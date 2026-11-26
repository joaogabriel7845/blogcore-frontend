import { useContext, useState } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { useNavigate } from "react-router";
import { ChevronDown, Icon, Moon, Sun, User } from "lucide-react";
import LogoutButton from "../ui/buttons/LogoutButton";

export function Header({ userLogged, fotoUrl }) {

    const { theme, isDark, setIsDark } = useContext(ThemeContext)
    const [menu, setMenu] = useState(false)

    const navigate = useNavigate()


    return (
        <div className={`fixed top-0 z-70 ${theme.bgHeader} ${theme.text} w-full flex justify-between md:px-10 px-5 py-4 border-b ${theme.border} shadow-md transition-all `}>

            <div className="w-full relative">

                <button onClick={() => setMenu(!menu)} className={`flex gap-2.5 items-center pl-1.5 pr-3.5 py-1.25 border ${theme.border} rounded-full hover:cursor-pointer`}>
                    
                    <div className={`w-10 h-10 flex justify-center items-center rounded-full overflow-hidden border ${theme.border}`}>
                        {fotoUrl === '' || fotoUrl === null ?
                            <User />
                            :
                            <img src={fotoUrl} className="w-full h-full object-cover" alt="" />
                        }
                    </div>
                    
                    <p className="text-sm tracking-wide font-[Space_Mono]">{userLogged.nome}</p>
                    <ChevronDown />

                </button>

                {menu && 
                    <div onClick={() => setMenu(false)} className="fixed inset-0"></div>
                }
                
                <div className={`${menu ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"} z-50 transition-all mt-1.5 flex flex-col absolute top-full rounded-md shadow-md ${theme.bg} border ${theme.border} text-sm font-[Space_Mono]`}>

                    <button onClick={() => {
                        navigate(`/perfil/${userLogged.id}`)
                    }} className={`flex px-3 py-2.5 gap-2 items-center hover:cursor-pointer ${theme.buttonHover}`}>
                        <User size={20}/>
                        <p>Minha conta</p>
                    </button>

                    <LogoutButton />

                </div>
                
            </div>

            <div className="relative flex gap-3 justify-center items-center">
                <button
                    className={`transition-all w-10 h-10 flex justify-center items-center rounded-full border ${theme.border} hover:cursor-pointer ${isDark ? "hover:bg-neutral-800/70" : "hover:bg-gray-200"}`}
                    onClick={() => isDark ? setIsDark(false) : setIsDark(true)}
                >

                    {isDark ? <Sun color="white" size={20} /> : <Moon color="black" size={20}/>}
                </button>
            </div>


        </div>
    )
}
