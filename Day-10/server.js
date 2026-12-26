const express = require("express");

const app = express();

const products = [
  { id: 1, name: "Laptop", price: 55000, category: "Electronics", stock: 10 },
  {
    id: 2,
    name: "Smartphone",
    price: 25000,
    category: "Electronics",
    stock: 15,
  },
  {
    id: 3,
    name: "Headphones",
    price: 2000,
    category: "Accessories",
    stock: 30,
  },
  { id: 4, name: "Keyboard", price: 1500, category: "Accessories", stock: 20 },

  { id: 5, name: "Mouse", price: 800, category: "Accessories", stock: 25 },

  { id: 6, name: "Monitor", price: 12000, category: "Electronics", stock: 8 },

  { id: 7, name: "Smartwatch", price: 5000, category: "Wearables", stock: 12 },

  { id: 8, name: "Tablet", price: 18000, category: "Electronics", stock: 7 },

  { id: 9, name: "Speaker", price: 3000, category: "Audio", stock: 18 },

  { id: 10, name: "Webcam", price: 2500, category: "Accessories", stock: 14 },
];

app.get("/", (req, res) => {
  res.send("server start");
});

app.get("/allProducts", (req, res) => {
  // console.log(req.query);
  let category = req.query.category;
  let stock = Number(req.query.stock);
  //   console.log(category);

  let filterProducts = [...products];
  //   console.log(filterProducts);

  if (category) {
    filterProducts = filterProducts.filter((product) => {
      return product.category == category;
    });
  }

  if (stock) {
    filterProducts = filterProducts.filter((product) => {
      return product.stock >= stock;
    });
  }

  res.send(filterProducts);
});

app.get("/allProducts/:productId", (req, res) => {
  //   console.log(req.params);
  let pId = req.params.productId;

  let product = products.find((product) => {
    return product.id == pId;
  });

  if (!product) {
    res.send({});
  }

  res.send(product);
});

app.listen(5001, () => {
  console.log("server running on port 5001");
});
