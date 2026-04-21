import React, { useState } from "react";
import Card from "../Card/Card";
import "./Parent.css";
import sourdough from "../../assets/images/sourdought.jpg";
import cake from "../../assets/images/chocolatecake.jpg";
import croissant from "../../assets/images/croissants.jpg";
import cinnamon from "../../assets/images/cinnabon.jpg";
import blueberry from "../../assets/images/blueberry.jpg";
import baguette from "../../assets/images/baguette.jpg";

const Parent = () => {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: "Butter Croissant",
      ingredients: ["Flour", "Butter", "Milk", "Yeast", "Sugar"],
      quantity: 0,
      price: 45,
      category: "Pastry",
      onsale: true,
      image: croissant,
    },
    {
      id: 2,
      name: "Chocolate Cake",
      ingredients: ["Cocoa", "Flour", "Eggs", "Sugar", "Butter"],
      quantity: 0,
      price: 220,
      category: "Cake",
      onsale: false,
      image: cake,
    },
    {
      id: 3,
      name: "Cinnamon Rolls",
      ingredients: ["Flour", "Cinnamon", "Sugar", "Butter", "Milk"],
      quantity: 0,
      price: 80,
      category: "Pastry",
      onsale: true,
      image: cinnamon,
    },
    {
      id: 4,
      name: "Sourdough Bread",
      ingredients: ["Flour", "Water", "Salt", "Natural Starter"],
      quantity: 0,
      price: 60,
      category: "Bread",
      onsale: false,
      image: sourdough,
    },
    {
      id: 5,
      name: "Blueberry Muffin",
      ingredients: ["Flour", "Blueberries", "Milk", "Eggs", "Sugar"],
      quantity: 0,
      price: 50,
      category: "Muffin",
      onsale: true,
      image: blueberry,
    },
    {
      id: 6,
      name: "Baguette",
      ingredients: ["Flour", "Water", "Yeast", "Salt"],
      quantity: 0,
      price: 30,
      category: "Bread",
      onsale: false,
      image: baguette,
    },
  ]);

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
    <section className="menu-section" id="order">
      <div className="menu-header">
        <span className="menu-leaf">🥖</span>
        <h2 className="menu-title">Our Menu</h2>
        <p className="menu-subtitle">
          Handcrafted daily — explore our most-loved dishes, pastries, and baked
          goods.
        </p>
      </div>
      <div className="container">
        <div className="row g-3">
          {products.map((product, index) => (
            <Card
              //key => helps in virtual dom , should be unique and stable (not change on re-render) , here we can use product.id as key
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
  );
};

export default Parent;
