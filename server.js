const express = require('express');
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

// Sample expense records
let expenses = [
    { id: 1, category: "Food", description: "Lunch at Cafe", amount: 250 },
    { id: 2, category: "Transport", description: "Cab fare", amount: 180 },
    { id: 3, category: "Entertainment", description: "Movie ticket", amount: 300 }
];

// Home route
app.get("/", (req, res) => {
    res.send("Welcome to Personal Expense Management API");
});

// Get all expenses
app.get("/expenses", (req, res) => {
    res.json(expenses);
});

// Get a single expense by ID
app.get("/expenses/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const expense = expenses.find(e => e.id === id);

    if (expense) {
        res.json(expense);
    } else {
        res.status(404).json({ msg: "Expense not found" });
    }
});

// Add a new expense
app.post("/expenses", (req, res) => {
    const { id, category, description, amount } = req.body;
    const newExpense = { id, category, description, amount };
    expenses.push(newExpense);
    res.json({ expense: newExpense, msg: "Expense added successfully" });
});

// Update an expense
app.put("/expenses/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const { category, description, amount } = req.body;

    const index = expenses.findIndex(e => e.id === id);
    if (index !== -1) {
        expenses[index] = { ...expenses[index], category, description, amount };
        res.json({ updatedExpense: expenses[index], msg: "Expense updated successfully" });
    } else {
        res.status(404).json({ msg: "Expense not found" });
    }
});

// Delete an expense
app.delete("/expenses/:id", (req, res) => {
    const id = parseInt(req.params.id);
    const index = expenses.findIndex(e => e.id === id);

    if (index !== -1) {
        expenses.splice(index, 1);
        res.json({ msg: "Expense deleted successfully" });
    } else {
        res.status(404).json({ msg: "Expense not found" });
    }
});

// Start server
app.listen(3000, () => {
    console.log("💸 Personal Expense Server started at http://localhost:3000");
});
