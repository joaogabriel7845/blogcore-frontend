import { useContext } from "react";
import { useNavigate } from "react-router";
import { ThemeContext } from "../../../context/ThemeContext";
import { LogOut } from "lucide-react";

function LogoutButton() {

  const { theme } = useContext(ThemeContext)

  const navigate = useNavigate();
  return (
    <button
      onClick={() => {
        localStorage.removeItem("token");
        navigate("/login");
      }}
      className={`flex px-3 py-2.5 gap-2 items-center border-t ${theme.border} text-red-400 hover:cursor-pointer hover:bg-red-400/20`}
      title="Sair"
    >
      <LogOut size={20}/>
      <p>Sair</p>
      
    </button>
  );
}

export default LogoutButton
