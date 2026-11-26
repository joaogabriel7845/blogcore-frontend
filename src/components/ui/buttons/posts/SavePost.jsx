import { Bookmark } from "lucide-react";

function SavePost({ onClick, theme }) {

    return (
        <button onClick={onClick} className={`flex gap-3 px-5 py-4 items-center hover:cursor-pointer transition-all ${theme.buttonHover}`}>
            <Bookmark size={20}/>
            <p>Salvar publicação</p>
        </button>
    )
}

export default SavePost