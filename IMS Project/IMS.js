const form = document.getElementById("inventoryForm");
const table = document.getElementById("inventoryTable");

let inventory = [];

form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("productName").value.trim();
  const qty = parseInt(document.getElementById("productQty").value);
  const price = parseFloat(document.getElementById("productPrice").value);

  if (!name || qty <= 0 || price <= 0) return;

  inventory.push({ name, qty, price }); 
  form.reset();
  renderInventory();
});

function renderInventory() {
  table.innerHTML = "";

  inventory.forEach((item, index) => {
    const row = document.createElement("tr");

    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.qty}</td>
      <td>₹${item.price.toFixed(2)}</td>
      <td><button onclick="deleteItem(${index})">Delete</button></td>
    `;

    table.appendChild(row);
  });
}

function deleteItem(index) {
  inventory.splice(index, 1);
  renderInventory();
}