const express = require("express");
const fs = require("fs");

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static("public"));

const file = "food.json";

function getFood() {
    return JSON.parse(fs.readFileSync(file, "utf8"));
}

function saveFood(food) {
    fs.writeFileSync(file, JSON.stringify(food, null, 2));
}

// Get food
app.get("/api/food", (req, res) => {
    res.json(getFood());
});

// Add food
app.post("/api/food", (req, res) => {

    const food = getFood();

    const newFood = {
        id: Date.now(),
        name: req.body.name,
        quantity: req.body.quantity,
        expiry: req.body.expiry,
        category: req.body.category,
        used: false
    };

    food.push(newFood);
    saveFood(food);

    res.json(newFood);
});

// Mark food as used
app.put("/api/food/:id", (req, res) => {

    const food = getFood();

    const item = food.find(
        x => x.id == req.params.id
    );

    if (item) {
        item.used = !item.used;
    }

    saveFood(food);

    res.json(item);
});

// Delete food
app.delete("/api/food/:id", (req, res) => {

    let food = getFood();

    food = food.filter(
        x => x.id != req.params.id
    );

    saveFood(food);

    res.json({ message: "Food deleted" });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});