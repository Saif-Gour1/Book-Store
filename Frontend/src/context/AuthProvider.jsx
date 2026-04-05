import React, { createContext, useContext, useState } from 'react'

export const AuthContext = createContext()

export function AuthProvider({ children }) {
    const initialAuthUser = localStorage.getItem("Users");
    const [authUser, setAuthuser] = useState(
        initialAuthUser ? JSON.parse(initialAuthUser) : undefined
    )
    return (
        <AuthContext.Provider value={[authUser, setAuthuser]}>
            {children}
        </AuthContext.Provider>
    )
}

export const useAuth = () => useContext(AuthContext);