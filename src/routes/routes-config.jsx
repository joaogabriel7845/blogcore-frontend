import { createBrowserRouter, Navigate } from "react-router";
import App from "../App";
import Register from "../pages/Register/Register";
import Login from "../pages/Login/Login";
import ErrorPage from "../pages/Error/ErrorPage";
import PerfilUser from "../pages/PerfilUser/PerfilUser";

const rotas = createBrowserRouter(
    [
        {
            path: "/",
            element: <Navigate to={'/login'}/>
        },
        {
            path: "/app",
            element: <App />
        },
        {
            path: "/register",
            element: <Register />
        },
        {
            path: "/login",
            element: <Login />
        },
        {
            path: "/perfil/:id",
            element: <PerfilUser />
        },
        {
            path: "/erro",
            element: <ErrorPage />
        }
    ]
)

export default rotas