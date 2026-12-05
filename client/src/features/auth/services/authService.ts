import apiClient from "../../../services/apiClient";
import { LoginCredentials,LoginResponse} from "../types/auth.types";

export const loginUser = async (
    credentials:LoginCredentials
): Promise<LoginResponse> =>{

    const response = await apiClient.post<LoginResponse>
    ("/auth/login",credentials);
    
    return response.data;


};