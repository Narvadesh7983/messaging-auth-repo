import { useState  } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { LoginFormData,loginSchema } from "../schemas/loginSchema";
import useAuth from "../hooks/useAuth";
import { data, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
const LoginForm = () =>{
    const{login} = useAuth();

    const navigate = useNavigate();
    const location = useLocation();

    const [showPassword,setShowPassword] = useState(false);
    const [apiError, setApiError] = useState("");
    const {
          register, handleSubmit, formState: {
            errors, isSubmitting,},   
               } = useForm<LoginFormData>({
                resolver: zodResolver(loginSchema),
               });

               const onSubmit = async (data:LoginFormData) =>{
                setApiError("");
                try{
                    await login(data);
                    const from = location.state?.from;
                    const destination = from?.pathname && from.pathname !=="/login"
                    ? from.pathname + (from.search || "") + (from.hash || ""): "/dashboard";

                    navigate(destination, {replace:true});
                }
                catch(error){
                    if(axios.isAxiosError(error)){
                        setApiError(error.response?.data.message ||"invalid email or pasword");
                    }
                    else{
                        setApiError("something went wrong");
                    }
                }
                
               };

               return(
                <div className="login_container">
                    <form className="login-form" onSubmit={handleSubmit(onSubmit)}>
                        <h2>Messaging Platform</h2>
                        <p>login to your account</p>
                        <label>email</label>

                        <input type="email" placeholder="enter your email" {...register("email")}/>
                        {errors.email && (<span className="error"> {errors.email.message}</span>)}

                        <label>password</label>

                        <div className="password-wrapper">
                            <input type={showPassword?"text":"password"} placeholder="enter your password" 
                            {...register("password")}/>
                            <button type="button" onClick={()=> setShowPassword(!showPassword)}>
                                {showPassword ? "hide" : "show"}
                            </button>
                        </div>

                        {errors.password && (<span className="error">{errors.password.message}
                        </span>)}

                        {apiError && (
                            <div className="api-error">
                                {apiError}
                            </div>
                        )}

                        <button type="submit" disabled = {isSubmitting}>
                            {isSubmitting ? "logging in" : "login"}
                        </button>
                    </form>

                </div>
               );
    };
    export default LoginForm;
