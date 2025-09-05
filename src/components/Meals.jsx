import { useEffect, useContext, useState } from "react";
import { currencyFormat } from "../util/formatting.js";
import Button from "./UI/Button.jsx";
import { CartContext } from "../store/CartContext.jsx";
import useHttp from "../hooks/useHttp.js";
import { Data } from '../store/available-meals.js'
import { MenuContext } from "../store/menuContext.jsx";

const BaseURL = "http://localhost:8080";
const requestConfig = { method: 'GET' }
const requestConfigDelete = {
    method: 'DELETE', headers: {
        'Content-Type': 'application/json'
    }
}


export default function Meals({ meal }) {
    const cartCtx = useContext(CartContext);
    const { menu, setMenu, updateCall, menuItemNumber, removeMenuItem, deleteAll } = useContext(MenuContext);
    const { responseData: meals, error, loading, sendRequest, resetSuccess: resetGetSuccess } = useHttp(`${BaseURL}/foods`, requestConfig);
    const { sendRequest: sendDeleteRequest, error: deleteError, loading: deleteLoading, success: deleteSuccess, resetSuccess: resetDeleteSuccess } = useHttp();
    const { sendRequest: sendDeleteAll, error: deleteErrorAll, loading: deleteLoadingAll, success: deleteSuccessAll, resetSuccess: resetDeleteSuccessAll } = useHttp();

    const [mealIndex, setMealIndex] = useState(null)
    useEffect(() => {
        if (meals && menu.length === 0) {
            setMenu(meals);
        }

    }, [meals, menu]);

    useEffect(() => {
        if (deleteSuccess && mealIndex !== null) {
            if (menu.length === 1) {
                resetGetSuccess()
            }
            removeMenuItem(mealIndex);
            setMealIndex(null);
            resetDeleteSuccess()
        }

    }, [deleteSuccess, mealIndex]);

    useEffect(() => {
        if (deleteSuccessAll) {
            deleteAll();
            resetDeleteSuccessAll(mealIndex);
        }

    }, [deleteSuccessAll]);

    const removeMeals = async (meal, index) => {

        setMealIndex(index)
        await sendDeleteRequest(null, `${BaseURL}/foods/${meal.id}`, requestConfigDelete);
    };

    const addMeals = (meal) => {
        cartCtx.addItems({
            id: meal.id,
            name: meal.name,
            price: meal.price,
            amount: 1
        });
    }
    const deleteAllMenu = async () => {
        resetGetSuccess()
        await sendDeleteAll(null, `${BaseURL}/foods`, requestConfigDelete);
    }

    if (loading || deleteLoading) {
        return <p>Loading...</p>;
    }

    if (error || deleteError) {
        return <p>There is some error: {(error?.message || deleteError?.message)} {deleteSuccess}</p>;
    }
    if (!meals || meals.length === 0) {
        return <p>No meals found.</p>;
    }

    return (
        <>
            <div><Button handleClick={deleteAllMenu}>Delete All Menu : {menuItemNumber}</Button></div>
            <ul id="meals">
                {
                    menu.map((meal, i) => (
                        <div key={meal.id + `${i}`} className="meal-item">
                            <button className="close" onClick={() => removeMeals(meal, i)} >X</button>

                            <h3>{meal.name}</h3>
                            <img src={`src/components/${Data[i + 1] ? Data[i + 1].image : Data[1].image}`} alt="Meal" />

                            <p className="meal-item-description">{meal.descrption}</p>
                            <p className="meal-item-price">{currencyFormat.format(meal.price)}</p>
                            <div className="meal-item-actions">
                                <Button handleClick={() => addMeals(meal)}>Add Item</Button>
                            </div>
                        </div>
                    ))
                }

            </ul>
        </>
    )
}