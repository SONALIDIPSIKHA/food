
const BaseURL = "http://localhost:8080";

export async function fetchMeals() {
    try {
        const response = await fetch(`${BaseURL}/meals`);
        if (!response.ok) {
            throw new Error("Error getting meals");
        }
        const meals = await response.json();
        return meals;
    }
    catch (err) {
        console.log(err);
    }
}

export async function fetchOrders() {

}

export async function postOrder(order) {
    try {
        const response = await fetch(`${BaseURL}/orders`, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(order)
        });
        if (!response.ok) {
            throw new Error("Error getting meals");
        }
        const orderPlaced = await response.json();
        return meals;
    }
    catch (err) {
        console.log(err);
    }
}
