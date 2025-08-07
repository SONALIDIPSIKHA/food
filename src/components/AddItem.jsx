import { useContext } from "react";
import useHttp from "../hooks/useHttp.js";
import { AddItemContext } from "../store/addItemContext.jsx";
import Modal from "./UI/modal";

const requestConfig = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
}
const BaseURL = "http://localhost:8080";

export default function AddItem() {
    const addItemctx = useContext(AddItemContext)
    const { responseData: meals, error, loading, sendRequest } = useHttp(`${BaseURL}/foods`, requestConfig);

    function handleCheckout(event) {
        event.preventDefault();
        const fd = new FormData(event.target);
        const data = Object.fromEntries(fd.entries());
        Number(data.price)
        sendRequest(data);
        addItemctx.hide();
        addItemctx.updateCall()
    }

    if (loading) {
        return <p>Loading...</p>;
    }

    if (error) {
        return <p>Error: {error.message}</p>;
    }
    if (!loading && !error) {
        // addItemctx.hide(); //culprit
    }



    return (
        <Modal className="checkout" open={addItemctx.addItem == 'show'} >
            <button className="close" onClick={addItemctx.hide}>X</button>
            <h2>Add Item</h2>
            <form onSubmit={handleCheckout}>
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