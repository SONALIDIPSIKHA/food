import { createContext, useState } from "react";
import useHttp from "../hooks/useHttp";
const AddItemContext = createContext(() => ({
    addItem: '',
    showAddItem: () => { },
    hide: () => { },
    update: '',
    updateCall: () => { },
    deleteItem: () => { }
}));

function AddItemContextProvider({ children }) {
    const [addItem, setAddItem] = useState('')

    function showAddItem() {
        setAddItem('show');
    }

    function hide() {
        setAddItem('');
    }
    const [update, setUpdate] = useState(0); // ✅ Use number instead of string
    function updateCall() {
        setUpdate(prev => prev + 1); // ✅ Increment to trigger re-render
    }

    function deleteItem(item) {

    }

    const Ctx = {
        addItem: addItem,
        showAddItem: showAddItem,
        hide: hide,
        update: update,
        updateCall: updateCall,
    }
    console.log("AddItemContext rendered", Ctx);

    return (
        <AddItemContext.Provider value={Ctx}>
            {children}
        </AddItemContext.Provider>
    );
}

export { AddItemContext, AddItemContextProvider };
