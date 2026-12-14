import { createContext, useContext, useState } from "react";

const AuthContext = createContext ();

export function AuthProvider ({children}) {

    const [user, setUser] = useState(null);

    const loginSimulado = (email, rolSeleccionado = "cliente") => {
        if (rolSeleccionado === "admin") {
            setUser ({
                id: 1,
                nombre: "Felipe Admin",
                email: email || "admin@gmail.com",
                rol: "admin",
            });
        } else {
            setUser({
                id: 2,
                nombre: "juana cliente",
                email: email || "juana@gmail.com",
                rol: "cliente",
            });
        }
    };


    const logout = () => {
        setUser(null);
    };

    return (
        <AuthContext.Provider value={{user, loginSimulado, logout}}>
            {children}
        </AuthContext.Provider>
    );
}

export const useAuth = () => useContext(AuthContext)