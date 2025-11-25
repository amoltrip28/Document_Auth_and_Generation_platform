import React, { useContext, useState, useEffect } from "react";
import authService from "../services/authService";

const AuthContext = React.createContext();

export function useAuth() {
    return useContext(AuthContext);
}

export function AuthProvider({ children }) {
    const [currentUser, setCurrentUser] = useState(null);
    const [loading, setLoading] = useState(true);

    async function signup(email, password) {
        const user = await authService.register(email, password);
        // After registration, automatically log in
        return login(email, password);
    }

    async function login(email, password) {
        const { user } = await authService.login(email, password);
        setCurrentUser(user);
        return user;
    }

    function logout() {
        authService.logout();
        setCurrentUser(null);
    }

    useEffect(() => {
        // Check if user is already logged in
        const user = authService.getCurrentUser();
        const token = authService.getToken();

        if (user && token) {
            setCurrentUser(user);
        }

        setLoading(false);
    }, []);

    const value = {
        currentUser,
        signup,
        login,
        logout,
        isAuthenticated: authService.isAuthenticated,
    };

    return (
        <AuthContext.Provider value={value}>
            {!loading && children}
        </AuthContext.Provider>
    );
}
