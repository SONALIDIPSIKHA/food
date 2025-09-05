import { createContext, useState } from "react";

const AuthContext = createContext(() => {
    token: '';
    login: (token) => { };
    logout: () => { };

})
function AuthContextProvider({ children }) {
    const [token, setToken] = useState('')
    function login(token) {
        setToken(token)
        localStorage.setItem('token,token')
    }
    function logout() {
        setToken('')
        localStorage.removeItem('token')
    }
    const ctx = {
        token: token,
        login: login,
        logout: logout
    }
    console.log("login token changes", ctx)
    return (<AuthContext.Provider value={ctx}>
        {children}
    </AuthContext.Provider>)
}

export { AuthContext, AuthContextProvider };