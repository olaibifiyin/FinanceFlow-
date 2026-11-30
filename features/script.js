console.log("FinanceFlow is working");
let transactions = [
{
type: "income",
description: "Monthly Salary",
amount: 100000,
category: "Salary",
date: "2026-11-01"
},
{
type: "income",
description: "Business Payment",
amount: 20000,
category: "Business",
date: "2026-11-05"
},
{
type: "expense",
description: "Food",
amount: 15000,
category: "Food",
date: "2026-11-10"
},
{
type: "expense",
description: "Transportation",
amount: 10000,
category: "Transport",
date: "2026-11-15"
},
{
type: "expense",
description: "Shopping",
amount: 10000,
category: "Shopping",
date: "2026-11-20"
}
];

function formatMoney(amount) {
return "₦" + amount.toLocaleString("en-NG", {
minimumFractionDigits: 2,
maximumFractionDigits: 2
});
}

function updateDashboard() {
let totalIncome = 0;
let totalSpent = 0;

transactions.forEach(function(transaction) {
    if (transaction.type === "income") {
        totalIncome += transaction.amount;
    } else {
        totalSpent += transaction.amount;
    }
});

let balance = totalIncome - totalSpent;

document.getElementById("balance").textContent = formatMoney(balance);
document.getElementById("income").textContent = formatMoney(totalIncome);
document.getElementById("spent").textContent = formatMoney(totalSpent);
}

function displayTransactions() {
let transactionList = document.getElementById("transactionList");

transactionList.innerHTML = "";

transactions.forEach(function(transaction) {
    let item = document.createElement("div");

    item.style.padding = "15px 0";
    item.style.borderBottom = "1px solid #e2e8f0";

    let description = document.createElement("strong");
    description.textContent = transaction.description;

    let details = document.createElement("p");
    details.textContent = transaction.category + " • " + transaction.date;

    let amount = document.createElement("p");

    amount.textContent =
        (transaction.type === "income" ? "+" : "-") +
        formatMoney(transaction.amount);

    amount.style.color =
        transaction.type === "income" ? "#16a34a" : "#dc2626";

    item.appendChild(description);
    item.appendChild(details);
    item.appendChild(amount);

    transactionList.appendChild(item);
});
}

updateDashboard();
displayTransactions();

document.getElementById("transactionForm").addEventListener("submit", function(event) {
event.preventDefault();

let type = document.getElementById("type").value;
let description = document.getElementById("description").value;
let amount = Number(document.getElementById("amount").value);
let category = document.getElementById("category").value;
let date = document.getElementById("date").value;

let newTransaction = {
    type: type,
    description: description,
    amount: amount,
    category: category,
    date: date
};

transactions.unshift(newTransaction);

updateDashboard();
displayTransactions();

document.getElementById("transactionForm").reset();
});