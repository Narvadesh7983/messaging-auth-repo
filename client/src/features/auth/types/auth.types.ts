export interface User {
    _id:string;
    name:string;
    email:string;
}
export interface LoginCredentials {
    email:string;
    password:string;
}
export interface LoginResponse{
    token:string;
    user:User;
}
export interface AuthContextType{
    user:User | null;
    token:string | null;

    isAuthenticated:boolean;
    isLoading:boolean;
    sessionExpired:boolean;

    login:(
        Credentials: LoginCredentials) => Promise<void>;
    logout:()=>Promise<void>
}
