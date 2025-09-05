import { createContext, useState, useReducer } from "react";

const MenuContext = createContext({
    menuItemNumber: 0,
    menu: [],
    addMenuItem: () => { },
    removeMenuItem: () => { },
    deleteAll: () => { },
    // updateCall: () => { },
    showAddItem: () => { },
    hide: () => { },
    addItemStatus: "",
});

function menuReducer(state, action) {
    switch (action.type) {
        case "ADD_MENU":
            return {
                menu: [action.item, ...state.menu,],
                menuItemNumber: state.menuItemNumber + 1,
            };
        case "REMOVE_MENU":
            return {
                menu: state.menu.filter((_, idx) => {
                    return idx !== action.index
                }),
                menuItemNumber: state.menuItemNumber - 1,
            };
        case "DELETE_ALL_MENU":
            return {
                menu: [],
                menuItemNumber: 0,
            };
        case "SET_MENU":
            return {
                menu: action.items,
                menuItemNumber: action.items.length,
            };
        default:
            return state;
    }
}

function MenuContextProvider({ children }) {
    const [state, dispatch] = useReducer(menuReducer, {
        menu: [],
        menuItemNumber: 0,
    });

    const [addItemStatus, setAddItemStatus] = useState("");
    const [update, setUpdate] = useState(0);

    function showAddItem() {
        setAddItemStatus("show");
    }

    function hide() {
        setAddItemStatus("");
    }

    // function updateCall() {
    //     setUpdate((prev) => prev + 1);
    // }

    function addMenuItem(item) {
        console.log("called", item, "add menu ")
        dispatch({ type: "ADD_MENU", item });
    }

    function removeMenuItem(index) {
        dispatch({ type: "REMOVE_MENU", index });
    }

    function deleteAll() {
        console.log("triggered")
        dispatch({ type: "DELETE_ALL_MENU" });
    }

    function setMenu(items) {
        dispatch({ type: "SET_MENU", items });
    }

    const ctx = {
        menuItemNumber: state.menuItemNumber,
        menu: state.menu,
        addMenuItem,
        removeMenuItem,
        deleteAll,
        setMenu,
        hide,
        showAddItem,
        addItemStatus,
    };
    console.log(ctx, "meal")
    return (
        <MenuContext.Provider value={ctx}>
            {children}
        </MenuContext.Provider>
    );
}

export { MenuContext, MenuContextProvider };
