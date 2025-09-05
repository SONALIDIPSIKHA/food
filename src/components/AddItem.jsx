import { useContext, useEffect } from "react";
import useHttp from "../hooks/useHttp.js";
import Modal from "./UI/modal";
import { MenuContext } from "../store/menuContext.jsx";
const requestConfig = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
}
const BaseURL = "http://localhost:8080";

export default function AddItem() {
    const addItemctx = useContext(MenuContext)
    const { responseData: addedMeal, error, loading, sendRequest, success } = useHttp(`${BaseURL}/foods`, requestConfig);

    async function addNewMenu(event) {
        event.preventDefault();
        const fd = new FormData(event.target);
        const data = Object.fromEntries(fd.entries());
        Number(data.price)
        console.log(data)
        await sendRequest(data);
    }

    useEffect(() => {
        if (success && addedMeal) {
            addItemctx.hide();
            addItemctx.addMenuItem(addedMeal);
        }
    }, [success, addedMeal]);

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }



    return (
        <Modal className="checkout" open={addItemctx.addItemStatus == 'show'} >
            <button className="close" onClick={addItemctx.hide}>X</button>
            <h2>Add Item</h2>
            <form onSubmit={addNewMenu}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div>
                    <label htmlFor="description">Description</label>
                    <input type="text" id="description" name="description" required />
                </div>
                <div>
                    <label htmlFor="price">Price</label>
                    <input type="number" id="price" name="price" required />
                </div>
                <div>
                    <button type="submit">
                        Submit
                    </button>
                    <button type="button" onClick={addItemctx.hide}>
                        Cancel
                    </button>
                </div>
            </form>
        </Modal>
    );
}