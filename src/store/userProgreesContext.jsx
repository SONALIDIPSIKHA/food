import { createContext, useState } from "react";

const UserProgressContext = createContext(() => ({
    userProgress: '',
    showCart: () => { },
    hideCart: () => { },
    showCheckout: () => { },
    hideCheckout: () => { },
    showSubmit: () => { },
}));



function UserProgressContextProvider({ children }) {
    const [userProgress, setUserProgress] = useState('')//cart, checkout, etc.

    function showCart() {
        setUserProgress('CART');
    }

    function hideCart() {
        setUserProgress('');
    }

    function showCheckout() {
        setUserProgress('CHECKOUT');
    }

    function hideCheckout() {
        setUserProgress('');
    }
    function showSubmit() {
        setUserProgress('SUBMIT');
    }
    const Ctx = {
        userProgress: userProgress,
        showCart: showCart,
        hideCart: hideCart,
        showCheckout: showCheckout,
        hideCheckout: hideCheckout,
        showSubmit: showSubmit,
    }
    console.log("UserProgressContextProvider rendered", Ctx);
    return (
        <UserProgressContext.Provider value={Ctx}>
            {children}
        </UserProgressContext.Provider>
    );
}

export { UserProgressContext, UserProgressContextProvider };
