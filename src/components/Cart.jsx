import { use, useContext } from "react";
import { CartContext } from "../store/CartContext";
import Modal from "./UI/modal";
import { UserProgressContext } from "../store/userProgreesContext";

export default function Cart() {
    const cartCtx = useContext(CartContext)
    const userProgressCtx = useContext(UserProgressContext);

    return (
        <Modal className="cart" open={userProgressCtx.userProgress == 'CART'} >
            <button className="close" onClick={userProgressCtx.hideCart}>X</button>
            <h2>Your Cart</h2>
            <ul>
                {cartCtx?.items.map((item) => (
                    <li key={item.id}>
                        <span>{item.name}</span>
                        <span>₹{item.price}</span>
                        <span>x {item.amount}</span>
                    </li>
                ))}
                <li className="total">
                    <span>Total Amount</span>
                    <span>₹{cartCtx.totalAmount.toFixed(2)}</span>
                </li>
                <li className="actions">
                    <button onClick={cartCtx.clearItems}>Clear Cart</button>
                    <button onClick={userProgressCtx.showCheckout}>Checkout</button>
                </li>
            </ul>
            <p className="cart-total"> </p>
        </Modal>

    )
}