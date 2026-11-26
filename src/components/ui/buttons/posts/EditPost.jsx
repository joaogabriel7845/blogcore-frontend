import { Pen } from "lucide-react";

function EditPost({ onClick, theme }) {
    return (
        <button onClick={onClick} className={` flex gap-3 px-5 py-4 items-center hover:cursor-pointer transition-all ${theme.buttonHover}`}>
            <Pen size={20}/>
            <p>Editar publicação</p>
        </button>
    )
}

export default EditPost