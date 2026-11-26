import { useContext } from "react"
import { ThemeContext } from "../../../../context/ThemeContext"
import { Ellipsis } from "lucide-react"

function OptionsPostButton({ onClick }) {

    const { theme } = useContext(ThemeContext)

    return (
        <button onClick={(e) => { e.stopPropagation(); onClick() }} className={`w-9 h-9 flex justify-center items-center rounded-full transition-all ${theme.buttonHover} hover:cursor-pointer hover:border ${theme.border} hover:shadow-2xl`}>
            <Ellipsis size={20}/>
        </button>
    )
}

export default OptionsPostButton