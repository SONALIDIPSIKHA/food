import { useState, useEffect, useContext } from "react";
import { fetchMeals } from "./http/http.js";
import { currencyFormat } from "../util/formatting.js";
import Button from "./UI/Button.jsx";
import { CartContext } from "../store/CartContext.jsx";
import useHttp from "../hooks/useHttp.js";
import { use } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Data } from '../store/available-meals.js'
import { AddItemContext } from "../store/addItemContext.jsx";


const BaseURL = "http://localhost:8080";
const requestConfig = { method: 'GET' }
const requestConfigDelete = {
    method: 'DELETE', headers: {
        'Content-Type': 'application/json'
    }
}


export default function Meals({ meal }) {
    const cartCtx = useContext(CartContext);
    const { update } = useContext(AddItemContext)


    const { responseData: meals, error, loading, sendRequest } = useHttp(`${BaseURL}/foods`, requestConfig);
    const { sendRequest: sendDeleteRequest, error: deleteError, loading: deleteLoading, success: deleteSuccess } = useHttp();
    useEffect(() => {
        sendRequest();
    }, [update, sendRequest]);

    const removeMeals = async (meal) => {
        console.log("Remove meal clicked", meal.id);
        await sendDeleteRequest(null, `${BaseURL}/foods/${meal.id}`, requestConfigDelete);
        if (deleteSuccess)
            sendRequest(); // ✅ Re-fetch meals after delete
    };

    const addMeals = (meal) => {
        console.log("Add meal clicked", meal);
        cartCtx.addItems({
            id: meal.id,
            name: meal.name,
            price: meal.price,
            amount: 1
        });
    }
    if (loading || deleteLoading) {
        return <p>Loading...</p>;
    }

    if (error || deleteError) {
        return <p>There is some error: {(error?.message || deleteError?.message)}</p>;
    }
    if (!meals || meals.length === 0) {
        return <p>No meals found.</p>;
    }



    return (
        <ul id="meals">
            {
                meals.map((meal, i) => (
                    <div key={meal.id} className="meal-item">
                        <button className="close" onClick={() => removeMeals(meal)} >X</button>

                        <h3>{meal.name}{i}</h3>
                        <img src={`src/components/${Data[i + 1].image}`} alt="Meal" />

                        <p className="meal-item-description">{meal.descrption}</p>
                        <p className="meal-item-price">{currencyFormat.format(meal.price)}</p>
                        <div className="meal-item-actions">
                            <Button handleClick={() => addMeals(meal)}>Add Item</Button>
                        </div>
                    </div>
                ))
            }

        </ul>
    )
}