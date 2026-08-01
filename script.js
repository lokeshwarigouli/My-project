const form = document.getElementById("foodForm");
const foodList = document.getElementById("foodList");

async function loadFood() {

    const response = await fetch("/api/food");
    const food = await response.json();

    displayFood(food);
}

function displayFood(food) {

    foodList.innerHTML = "";

    food.forEach(item => {

        const div = document.createElement("div");

        div.className = "food";

        if (item.used) {
            div.classList.add("used");
        }

        div.innerHTML = `
            <h3>🍴 ${item.name}</h3>

            <p>📦 Quantity: ${item.quantity}</p>

            <p>🏷️ Category: ${item.category}</p>

            <p>📅 Expiry: ${item.expiry}</p>

            <p>
                ${item.used ? "✅ Used" : "⏳ Available"}
            </p>

            <button onclick="useFood(${item.id})">
                ${item.used ? "Undo" : "Mark Used"}
            </button>

            <button
                class="delete"
                onclick="deleteFood(${item.id})">
                Delete
            </button>
        `;

        foodList.appendChild(div);
    });

    document.getElementById("total").innerText = food.length;

    document.getElementById("saved").innerText =
        food.filter(item => item.used).length;
}


form.addEventListener("submit", async function(e) {

    e.preventDefault();

    const data = {
        name: document.getElementById("name").value,
        quantity: document.getElementById("quantity").value,
        category: document.getElementById("category").value,
        expiry: document.getElementById("expiry").value
    };

    await fetch("/api/food", {

        method: "POST",

        headers: {
            "Content-Type": "application/json"
        },

        body: JSON.stringify(data)
    });

    form.reset();

    loadFood();
});


async function useFood(id) {

    await fetch(`/api/food/${id}`, {
        method: "PUT"
    });

    loadFood();
}


async function deleteFood(id) {

    await fetch(`/api/food/${id}`, {
        method: "DELETE"
    });

    loadFood();
}


loadFood();