const token_key = "msg_t";
const user_key = "msg_u";

export const saveSession = (token:string,
    user:object
) => {
    localStorage.setItem(token_key,token);
    localStorage.setItem(user_key,JSON.stringify(user));
};

export const getToken = ():string | null => {
    return localStorage.getItem(token_key);
};
export const getUser = () =>{
     const user  = localStorage.getItem(user_key);

    if(!user) return null;
    try {
        return JSON.parse(user)
    } catch{
        clearSession();
        return null;
        
    }
};
export const clearSession = () =>{
    localStorage.removeItem(token_key);
    localStorage.removeItem(user_key);
};


