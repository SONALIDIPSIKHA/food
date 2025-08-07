import { use } from "react";
import { createContext, useState, useReducer, act } from "react";

export const CartContext = createContext(() => {
    items: [];
    totalAmount: 0;
    totalItems: 0;
    addItems: (item) => { };
    removeItems: (id) => { };
    // updateItems: (item) => { };
    clearItems: () => { };
}
)

function cartReducer(state, action) {
    if (action.type === "ADD_ITEM") {
        const stateData = { items: state.items.map(item => item), totalAmount: state.totalAmount, totalItems: state.totalItems };
        if (state.items.length === 0) {
            stateData.items.push({ ...action.item, 'amount': 1 });
            stateData.totalAmount = Number( action.item.price);
            stateData.totalItems = 1;
            return { ...stateData }
        }
        const existingItemIndex = state.items.findIndex(item => item.id === action.item.id);
        const existingItem = state.items[existingItemIndex];
        if (existingItem) {
            const updatedItem = { ...existingItem, amount: existingItem.amount + 1 };
            stateData.items[existingItemIndex] = updatedItem;
        } else {
            stateData.items.push({ ...action.item, 'amount': 1 });
        }
        stateData.totalAmount = state.totalAmount + Number(action.item.price);
        stateData.totalItems = state.totalItems + 1;
        return { ...stateData }

    }
    if (action.type === "REMOVE_ITEM") {
        const existingItemIndex = state.items.findIndex(item => item.id === action.id);
        const existingItem = state.items[existingItemIndex];
        const stateData = { items: state.items.map(item => item), totalAmount: state.totalAmount, totalItems: state.totalItems };
        if (existingItem) {
            if (existingItem.amount === 1) {
                stateData.items.splice(existingItemIndex, 1);
            } else {
                const updatedItem = { ...existingItem, amount: existingItem.amount - 1 };
                stateData.items[existingItemIndex] = updatedItem;
            }
            stateData.totalAmount = state.totalAmount - Number(existingItem.price);
            stateData.totalItems = state.totalItems - 1;
        }
        return { ...stateData }
     }
     if(action.type === "CLEAR_ITEMS") {
        return {
            items: [],
            totalAmount: 0,
            totalItems: 0
        }
     }
    return state;
}

export function CartContextProvider({ children }) {

    const [cart, dispatchCartAction] = useReducer(cartReducer, {
        items: [],
        totalAmount: 0,
        totalItems: 0,
    });

    function addItems(item) {
        dispatchCartAction({ type: "ADD_ITEM", item: item });
    }
    function removeItems(id) {
        dispatchCartAction({ type: "REMOVE_ITEM", id: id });
    }
    function updateItems(item) {
        dispatchCartAction({ type: "UPDATE_ITEM", item: item });
    }
    function clearItems() {
        dispatchCartAction({ type: "CLEAR_ITEMS" });
    }
    const cartContextValue = {
        items: cart.items,
        totalAmount: cart.totalAmount,
        totalItems: cart.totalItems,
        addItems: addItems,
        removeItems: removeItems,
        updateItems: updateItems,
        clearItems: clearItems
    }
    console.log("cartContextValue", cartContextValue);
    return (
        <CartContext.Provider value={cartContextValue}>
            {children}
        </CartContext.Provider>
    )
}

// export default CartContext;
// export { CartContextProvider };