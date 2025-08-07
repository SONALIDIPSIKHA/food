import { useContext } from "react";
import { UserProgressContext } from "../store/userProgreesContext";
import Modal from "./UI/modal";
import { CartContext } from "../store/CartContext";
import { postOrder } from "./http/http.js";
import useHttp from "../hooks/useHttp.js";

const requestConfig = {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    }
}
const BaseURL = "http://localhost:8080";

export default function CheckOut({ handleClick, className }) {
    const userProgressCtx = useContext(UserProgressContext);
    const cartCtx = useContext(CartContext);
    const totalAmount = cartCtx.totalAmount
    const items = cartCtx.items;
    const { responseData: meals, error, loading, sendRequest } = useHttp(`${BaseURL}/orders`, requestConfig);

    function handleCheckout(event) {
        event.preventDefault();
        const fd = new FormData(event.target);
        const data = Object.fromEntries(fd.entries());

        sendRequest({ order: { items, customer: data } });
        userProgressCtx.showSubmit();
        cartCtx.clearItems();
    }

    return (
        <Modal className="checkout" open={userProgressCtx.userProgress == 'CHECKOUT'} >
            <button className="close" onClick={userProgressCtx.hideCart}>X</button>
            <h2>CheckOut</h2>
            <p>Total amount {totalAmount}</p>
            <form onSubmit={handleCheckout}>
                <div>
                    <label htmlFor="name">Name</label>
                    <input type="text" id="name" name="name" required />
                </div>
                <div>
                    <label htmlFor="name">Email id</label>
                    <input type="text" id="email" name="email" required />
                </div>
                <div>
                    <label htmlFor="name">Addres</label>
                    <textarea name="address" id="address" ></textarea>
                </div>
                <div>
                    <button type="submit">
                        Submit
                    </button>
                    <button type="button" onClick={userProgressCtx.hideCart}>
                        Cancel
                    </button>
                </div>
            </form>
        </Modal>
    );
}