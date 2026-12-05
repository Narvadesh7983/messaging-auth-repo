import { BrowserRouter,Routes,Route,Navigate } from "react-router-dom";
import { AuthProvider } from "./features/auth/contexts/AuthContext";
import ProtectedRoute from "./routes/ProtectedRoute";
import PublicRoute from "./routes/PublicRoute";
import LoginPage from "./pages/LoginPage";
import DashboardPage from "./pages/DashboardPage";
import ConversationsPage from "./pages/ConversationsPage";
import ConversationDetailsPage from "./pages/ConversationDetailsPage";
import ProfilePage from "./pages/ProfilePage";
import NotFoundPage from "./pages/NotFoundPage";


const App = () =>{
  return (
    <BrowserRouter>
    <AuthProvider>
      <Routes>

        <Route element={<PublicRoute/>}>
         <Route path="/login" element={<LoginPage/>} />
         </Route>

         <Route element={<ProtectedRoute/>}>
          <Route path="/" element={<Navigate to="/dashboard" replace />}
            />

         <Route path="/dashboard" element={<DashboardPage/>}
         />

         <Route path="/conversations" element={<ConversationsPage/>}
         />

          <Route path="/conversations/:conversationId" element={<ConversationDetailsPage/>}
         />

          <Route path="/profile" element={<ProfilePage/>}
         />
         </Route>

         <Route path="*" element={<NotFoundPage/>}/>

        </Routes></AuthProvider></BrowserRouter>
  );
};

export default App;