import { useLocation,Outlet,Navigate } from "react-router-dom";
import useAuth from "../features/auth/hooks/useAuth";
import LoadingScreen from "../components/shared/LoadingScreen";

const ProtectedRoute = () => {
    const {
        isAuthenticated, isLoading,
    } = useAuth();
    const location = useLocation();
    if(isLoading){
        return<LoadingScreen/>;
    }
     if (!isAuthenticated) {
    return (
      <Navigate
        to="/login" replace state={{ from: location }}
      />
    );
  }
  return <Outlet/>;     

};
export default ProtectedRoute;