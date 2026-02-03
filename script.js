class InventoryItem {
    constructor(name, price, quantity, lastUpdated) {
        this.id = 
        this.name = name;
        this.price = price;
        this.quantity = quantity;
        this.lastUpdated = lastUpdated;
    }

    updateQuantity(newQuantity) {
        this.quantity = newQuantity;
        this.lastUpdated = new Date().toISOString();
    }
}

const exampleInventory = [
    new InventoryItem("Apple", 0.5, 100, "2024-06-15T10:00:00Z"),
]

const inventory = [
    new InventoryItem("Banana", 0.3, 150, "2024-06-14T09:30:00Z"),
    new InventoryItem("Orange", 0.7, 80, "2024-06-13T11:15:00Z"),
    new InventoryItem("Grapes", 2.0, 50, "2024-06-12T14:45:00Z"),
];

function createAdminInventoryTableRow(item) {
    const row = document.createElement('tr');

    const idCell = document.createElement('td');
    idCell.textContent = item.id;
    row.appendChild(idCell);

    const nameCell = document.createElement('td');
    nameCell.textContent = item.name;
    row.appendChild(nameCell);

    const priceCell = document.createElement('td');
    priceCell.textContent = `$${item.price.toFixed(2)}`;
    row.appendChild(priceCell);

    const quantityCell = document.createElement('td');
    quantityCell.textContent = item.quantity;
    row.appendChild(quantityCell);

    return row;
}

function populateInventoryTable() {
    const tableBody = document.getElementById('inventory-table-body');
    for(let i = 0; i < inventory.length; i++){
        const row = createAdminInventoryTableRow(inventory[i]);
        tableBody.appendChild(row);    
    }
}

function addInventory(name,price,quantity){
    for(let i = 0; i < inventory.length; i++){
        if(inventory[i].name === name){
            inventory[i].quantity += quantity;
            inventory[i].lastUpdated = new Date().toISOString();
            return;
        }
    }
    const newItem = new InventoryItem(name,price,quantity,new Date().toISOString());
    inventory.push(newItem);
}

function addListenerToAddInventoryForm(){
    function handleSubmitEvent(event){
        event.preventDefault();
        const data = Object.fromEntries(new )
    }
    const formBody = document.getElementById('update-inventory-form');
    formBody.addEventListener('submit')
}



populateInventoryTable();


