import { useContext } from "react"
import { ThemeContext } from "../../../context/ThemeContext"
import { AtSign, Eye, EyeClosed, Lock, User } from "lucide-react"

function AuthInput({ mode = "normal", name, verSenha, onChange, setVerSenha, className, value, inputProps = {} }) {
    
    const { theme } = useContext(ThemeContext)
    const handleChange = (event) => {
        inputProps.onChange?.(event)
        onChange?.(event)
    }
    
    if (mode === "password") {
        return (
            <div className="w-full max-w-xl flex flex-col gap-2">

                <div className="w-full relative flex justify-between gap-4">

                    <div className="flex justify-center items-center absolute left-0 top-0 px-3 h-full">
                        <Lock className="text-gray-500" size={20}/>
                    </div>

                    <input {...inputProps} onChange={handleChange} value={value} placeholder={name} type={verSenha ? "text" : "password"} className={`${className} pl-10 pr-10 flex flex-1 outline-0 px-4 py-3.5 border ${theme.border} shadow-md transition-all focus:ring focus:ring-gray-600 focus:rounded-md `} />                    

                    <button type="button" className="absolute right-0 top-0 px-3 h-full hover:cursor-pointer" onClick={() => setVerSenha(!verSenha)}>
                        {verSenha ? <Eye size={20}/> : <EyeClosed size={20}/>}
                    </button>

                </div>
                
            </div>
        )
    }

    return (
        <div className="w-full max-w-xl flex flex-col relative">

            <div className="flex justify-center items-center absolute left-0 top-0 px-3 h-full text-gray-500">
                {name === "E-mail" ? <AtSign size={20}/> : <User size={20}/>}
            </div>
            <input {...inputProps} onChange={handleChange} value={value} placeholder={name} className={`${className} pl-10 outline-0 px-4 py-3.5  border ${theme.border} shadow-md transition-all focus:ring focus:ring-gray-600  focus:rounded-md`} />
            
        </div>
    )
}

export default AuthInput