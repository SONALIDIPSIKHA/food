import { ColdObservable } from 'rxjs/internal/testing/ColdObservable';
import logoImg from '../assets/logo.jpg';
import Button from "../components/UI/Button.jsx";
import { use, useContext, useRef } from 'react';
import { CartContext } from '../store/CartContext.jsx';
import { UserProgressContext } from '../store/userProgreesContext.jsx';
import { AddItemContext } from '../store/addItemContext.jsx';

export default function Header() {
    const cartCtx = useContext(CartContext)
    const UserProgressCtx = useContext(UserProgressContext);
    const AddItemCtx = useContext(AddItemContext);

    function showCart() {
        UserProgressCtx.showCart();
    }
    function showFoodItem() {
        AddItemCtx.showAddItem()
    }

    return (
        <header id="main-header">
            <div id="title">
                <img src={logoImg} alt="" />
                <h1>Food Truck</h1>
            </div>
            <nav>
                <Button handleClick={showCart}>Cart ({cartCtx.totalItems})</Button>
                <Button handleClick={showFoodItem}>Add Item</Button>

            </nav>
        </header>
    );
}