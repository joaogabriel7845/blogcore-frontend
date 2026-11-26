import { Trash } from "lucide-react"

function DeletePost({ onClick }) {
    return (
        <button onClick={onClick} className="flex gap-3 px-5 py-4 items-center hover:cursor-pointer text-red-400 transition-all hover:bg-red-400/20">
            <Trash size={20}/>
            <p>Excluir publicação</p>
        </button>
    )
}

export default DeletePost