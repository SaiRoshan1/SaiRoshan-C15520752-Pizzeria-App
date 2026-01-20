import { useEffect, useState } from "react";
import axios from "axios";

function BuildPizza() {
  const [pizzas, setPizzas] = useState([]);
  const [selectedPizza, setSelectedPizza] = useState(null);
  const [ingredients, setIngredients] = useState([]);
  const [selected, setSelected] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:5001/pizzas").then(res => setPizzas(res.data));
    axios.get("http://localhost:5002/ingredients")
      .then(res => setIngredients(res.data));
  }, []);

  const toggle = (item) => {
    setSelected(prev =>
      prev.includes(item)
        ? prev.filter(i => i !== item)
        : [...prev, item]
    );
  };

  const total = selected.reduce((sum, i) => sum + i.price, 0);
  const handleCustomise = async () => {
    if (!selectedPizza) {
      alert("Please select a base pizza");
      return;
    }

    const customName =
      selectedPizza.name + " (Custom)";

    const finalPrice =
      selectedPizza.price + total;

    await axios.post("http://localhost:5003/cart", {
      pizzaId: selectedPizza.id + "-custom-" + Date.now(),
      name: customName,
      image: selectedPizza.image,
      price: finalPrice,
      quantity: 1,
      customIngredients: selected.map(i => i.tname)
    });

    window.dispatchEvent(new Event("cartUpdated"));
    await new Promise(resolve => setTimeout(resolve, 100));
    alert("Custom pizza added to cart!");
  };


  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🍕 Customise Pizza</h2>
       <div className="mb-3 text-center">
        <select
          className="form-select w-50 mx-auto"
          onChange={(e) =>
            setSelectedPizza(
              pizzas.find(p => p.id === e.target.value)
            )
          }
        >
          <option value="">Select Base Pizza</option>
          {pizzas.map(p => (
            <option key={p.id} value={p.id}>
              {p.name} — ₹{p.price}
            </option>
          ))}
        </select>
      </div>
      <table className="table table-bordered text-center table-striped w-75 table-sm mx-auto">
        <thead className="table-dark">
          
        </thead>
        <tbody>
          {ingredients.map(i => (
            <tr key={i.id} style={{ height: "48px" }}>
              <td>
                <img src={i.image} width="75" height="45" />
              </td>
              <td className="fw-bold justify-content-between px-2">
                {i.tname} ₹{i.price}
              </td>
              <td>
                <input type="checkbox" onChange={() => toggle(i)} />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

       {selectedPizza && (
        <div className="text-center mt-3">
          <h5>Base Price: ₹{selectedPizza.price}</h5>
          <h5>Ingredients: ₹{total}</h5>
          <h4>Total: ₹{selectedPizza.price + total}</h4>
        </div>
      )}
      <div className="d-flex justify-content-center mt-2">
        <button className="btn btn-success" onClick={handleCustomise}>
          Customise
        </button>
      </div>

    </div>
  );
}

export default BuildPizza;
