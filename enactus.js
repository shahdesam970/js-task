const inventory = [
  { id: 1, name: "Basic T-Shirt", price: 200, qty: 25 },
  { id: 2, name: "Jeans", price: 450, qty: 10 },
  { id: 3, name: "Sneakers", price: 1200, qty: 5 },
  { id: 4, name: "Cap", price: 100, qty: 0 }
];

function getProductById(id) {
  for (let item of inventory) {
    if (item.id === id) {
      return item;
    }}
  return null;}

function calculateItemValue(product) {
  const price = Number(product.price) || 0;
  const qty = Number(product.qty) || 0;
  if (isNaN(product.price) || isNaN(product.qty)) {
    console.log("Warning: invalid numeric value"); }
  return price * qty;
}

function calculateInventoryValue(arr) {
  let total = 0;
  for (let product of arr) {
    total += calculateItemValue(product); }
  return total;
}

function sellProduct(id, amount) {
  const product = getProductById(id);

  if (!product) {
    console.log("Product not found.");
    return;
  }

  if (isNaN(amount) || amount <= 0) {
    console.log("Invalid amount. Amount must be a positive number.");
    return;
  }

  if (product.qty < amount) {
    console.log("Insufficient stock for " + product.name + ".");
    return;
  }

  product.qty = product.qty - amount;

  console.log("Sold " + amount + " x " + product.name + " Remaining qty: " + product.qty);
}

function printInventory() {
  for (let product of inventory) {
    const value = calculateItemValue(product);
    console.log(   "ID: " + product.id +   " | Name: " + product.name +  " | Price: " + product.price +  " | Qty: " + product.qty +" Value: " + value );
  }}

// Bouns
function addNewProduct(name, price, qty) {
  const numericPrice = Number(price) || 0;
  const numericQty = Number(qty) || 0;

  if (isNaN(price) || isNaN(qty)) {
    console.log("Warning: price/qty corrected to 0 due to invalid input.");
  }

  const newId = inventory.length > 0 ? inventory[inventory.length - 1].id + 1 : 1;

  const newProduct = {
    id: newId,
    name: name,
    price: numericPrice,
    qty: numericQty
  };

  inventory.push(newProduct);

  console.log("Added new product: " + name + " (ID: " + newId + ")");
}



printInventory();

console.log("Total inventory value: " + calculateInventoryValue(inventory));

sellProduct(3, 2);
sellProduct(4, 1);
