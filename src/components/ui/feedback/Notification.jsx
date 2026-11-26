import { Bounce, ToastContainer } from "react-toastify";
import { ThemeContext } from "../../../context/ThemeContext";
import { useContext } from "react";

export default function Notification() {

    const { isDark } = useContext(ThemeContext)

    return (
        <ToastContainer
            position="top-center"
            autoClose={3000}
            hideProgressBar={false}
            newestOnTop={false}
            closeOnClick={false}
            rtl={false}
            pauseOnFocusLoss
            draggable
            pauseOnHover
            theme={isDark ? "dark" : "light"}
            transition={Bounce}
        />
    )
}
