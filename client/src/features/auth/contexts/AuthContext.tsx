import React, {createContext, useEffect,useState,useCallback, Children,} from "react";
import { useNavigate } from "react-router-dom";
import { User, LoginCredentials,AuthContextType } from "../types/auth.types";
import { loginUser } from "../services/authService";
import { saveSession,clearSession,getToken,getUser } from "../../../utils/session";
import { setupInterceptors } from "../../../services/interceptors";

export const AuthContext = createContext<AuthContextType | undefined>(undefined);
                     
    interface AuthProviderProps{
        children: React.ReactNode;
    }
     
    export const AuthProvider = ({children,}: AuthProviderProps) =>{
           const navigate  = useNavigate();

            const [user, setUser] = useState<User | null>(null);
            const [token, setToken] = useState<string | null>(null);

            const [isLoading, setIsLoading] = useState(true);
            const [sessionExpired, setSessionExpired] = useState(false);

            const isAuthenticated = !!user && !!token;

    useEffect(() =>{
        const storedToken = getToken();
        const storedUser = getUser();

        if(storedToken && storedUser){
            setToken(storedToken);
            setUser(storedUser);
        }
        else{
            clearSession();
        }

        setIsLoading(false);
    }, []);

    const handleSessionExpired = useCallback(() =>{
        clearSession();

        setToken(null);
        setUser(null);
        setSessionExpired(true);

        navigate("/login", {replace:true});
    },[navigate]);

    useEffect(() =>{
        const cleanup = setupInterceptors(handleSessionExpired);
        return cleanup;
    },[handleSessionExpired]);

    const login = async(credentials: LoginCredentials) =>{
        const response = await loginUser(credentials);
        saveSession(response.token, response.user);

        setToken(response.token);
        setUser(response.user);
        setSessionExpired(false);
    };

    const logout = async () =>{
        clearSession();
        setToken(null);
        setUser(null);
        setSessionExpired(false);
        navigate("/login", {replace:true});
    };

    const value:AuthContextType = {
        user, token, isAuthenticated, isLoading, sessionExpired, login, logout,
    };

    return (
        <AuthContext.Provider value={value}>
            {children}
        </AuthContext.Provider>
    );

    };