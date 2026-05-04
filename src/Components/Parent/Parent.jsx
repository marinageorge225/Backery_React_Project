import React, { useEffect, useState } from "react";
import Card from "../Card/Card";
import "./Parent.css";
import Loader from "../Loader/Loader";
import axios from "axios";

const Parent = () => {
  const [products, setProducts] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState(null);
  //component did mount
  // async function getProducts() {
  //   // let data = await fetch("http://localhost/bakery-api/products.php");
  //   // data = await data.json();
  //   // console.log(data);
  //   // setIsLoading(false);
  //   // setProducts(data);
  //   setIsLoading(true);
  //   let { data } = await axios.get("http://localhost/bakery-api/products.php");
  //   setIsLoading(false);
  //   setProducts(data);
  // }

  useEffect(() => {
    async function getProducts() {
      // let data = await fetch("http://localhost/bakery-api/products.php");
      // data = await data.json();
      // console.log(data);
      // setIsLoading(false);
      // setProducts(data);
      setIsLoading(true);
      try {
        let { data } = await axios.get(
          "http://localhost/bakery-api/products.php",
        );
        // setIsLoading(false);
        setProducts(data);
      } catch (error) {
        console.log(error.message);
        setErrorMsg("Failed to fetch products");
        // setIsLoading(false);
      } finally {
        setIsLoading(false);
      }
    }
    getProducts();
  }, []);

  function incrementQuantity(index) {
    let newProducts = structuredClone(products);
    newProducts[index].quantity++;
    setProducts(newProducts);
  }

  function decrementQuantity(index) {
    let newProducts = structuredClone(products);
    if (newProducts[index].quantity > 0) {
      newProducts[index].quantity--;
      setProducts(newProducts);
    }
  }

  return (
    <>
      {isLoading ? (
        <Loader />
      ) : errorMsg ? (
        <p className="error">{errorMsg}</p>
      ) : (
        <section className="menu-section" id="order">
          <div className="menu-header">
            <span className="menu-leaf">🥖</span>
            <h2 className="menu-title">Our Menu</h2>
            <p className="menu-subtitle">
              Handcrafted daily — explore our baked goods.
            </p>
          </div>

          <div className="container">
            <div className="row g-3">
              {products.map((product, index) => (
                <Card
                  key={product.id}
                  index={index}
                  product={product}
                  incrementQuantity={incrementQuantity}
                  decrementQuantity={decrementQuantity}
                />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
};

export default Parent;
