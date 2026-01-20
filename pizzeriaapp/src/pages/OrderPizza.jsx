import { useEffect, useState } from "react";
import axios from "axios";

function OrderPizza() {
  const [pizzas, setPizzas] = useState([]);

  useEffect(() => {
    axios
      .get("http://localhost:5001/pizzas") // pizza microservice
      .then((res) => setPizzas(res.data))
      .catch((err) => console.error(err));
  }, []);

  

 const addToCart = async (pizza) => {
  try {
    await axios.post("http://localhost:5003/cart", {
      pizzaId: pizza.id,
      name: pizza.name,
      image: pizza.image,
      price: pizza.price,
      quantity: 1
    });

    // 🔔 Trigger mini-cart refresh
    window.dispatchEvent(new Event("cartUpdated"));
    await new Promise(resolve => setTimeout(resolve, 100));
    alert(pizza.name+" added to cart!")

  } catch (error) {
    console.error("Error adding to cart:", error);
  }
};


  return (
    <div className="container mt-4">
      <h2 className="text-center mb-4">🍕 Order Pizza</h2>

      <div className="row mb-10">
        {pizzas.map((pizza) => (
          <div className="col-md-4 mb-4" key={pizza.id}>
            <div className="card h-100 shadow-sm">
              <img
                src={pizza.image}
                className="card-img-top"
                alt={pizza.name}
                style={{ height: "200px", objectFit: "cover" }}
              />

              <div className="card-body d-flex flex-column">
                <div className="d-flex align-items-center gap-2 mb-1">
                  <h5 className="card-title mb-0">{pizza.name}</h5>

                  <span
                    style={{
                      width: "14px",
                      height: "14px",
                      display: "inline-block",
                      borderRadius: "4px",
                      backgroundColor: pizza.type === "veg" ? "green" : "red"
                    }}
                  ></span>
                </div>



                <p className="fw-bold text-success">
                  ₹{pizza.price}
                </p>

                <p className="small mb-1">
                  <strong>Ingredients:</strong> {pizza.ingredients.join(", ")}
                </p>

                <p className="small">
                  <strong>Toppings:</strong> {pizza.topping.join(", ")}
                </p>


                <button className="btn btn-success mt-auto"  onClick={() => addToCart(pizza)}>
                  Add to Cart
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default OrderPizza;
