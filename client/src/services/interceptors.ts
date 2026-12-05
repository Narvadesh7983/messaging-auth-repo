import apiClient from "./apiClient";
import { getToken } from "../utils/session";

let interceptorId: number | null=null;

export const setupInterceptors = ( onsessionExpired: () => void
) =>{
    if(interceptorId !== null){
        apiClient.interceptors.request.eject(interceptorId);
    }
    interceptorId = apiClient.interceptors.request.use(
        (config) => {
            const token = getToken();

            if(token){
                config.headers.Authorization = `Bearer ${token}`
            }
            return config;
        }
    );

    const responseInterceptor =  apiClient.interceptors.response.use((response) => response,
         (error) =>{

            const status = error.response?.status;

            const requestUrl = error.config?.url || "";

            if(status === 401 && !requestUrl.includes("/auth/login")){
                onsessionExpired();
            }

            if(status === 403){
                console.error("you are not allowed ");
            }
            return  Promise.reject(error);
         }
        );

        return () =>{
                if(interceptorId!==null){
                    apiClient.interceptors.request.eject(interceptorId);
                    interceptorId = null;
                }
                apiClient.interceptors.response.eject(responseInterceptor);
        };
};