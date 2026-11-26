import { useEffect, useState } from "react";
import { ChevronLeft, SquarePen, User } from "lucide-react"
import BaseInput from "./inputs/BaseInput";
import { editarBio, editarNome } from "../../services/api";

function ModalEditPerfil({ theme, valores, perfil, setPerfil, editarFoto, setEditando, onChange }) {
    const token = localStorage.getItem('token')
    const [fotoSelecionada, setFotoSelecionada] = useState(null);
    const [previewFoto, setPreviewFoto] = useState("");
    
    const [tentouSalvar, setTentouSalvar] = useState(false)
    const erros = {
        nome: !valores.nome.trim() 
        ? "O nome é obrigatório." 
        : valores.nome.trim().length < 2
            ? "O nome deve ter pelo menos 2 caracteres."
            : "",
        bio: !valores.bio.trim() ? "A bio é obrigatória." : "",
    }

    const formularioInvalido = Boolean(erros.nome || erros.bio)

    useEffect(() => {
        return () => {
            if (previewFoto) URL.revokeObjectURL(previewFoto);
        };
    }, [previewFoto]);

    return (
    <div className="fixed px-2 inset-0 z-90 flex justify-center items-center bg-black/50">
        <div className={`w-full z-100 flex flex-col justify-center items-center gap-5 relative max-w-2xl p-7 ${theme.bg} rounded-md shadow-md overflow-hidden`}>
            
            <button onClick={() => setEditando(false)} className={`absolute left-5 top-5 p-2 transition-all border ${theme.border} ${theme.buttonHover} hover:cursor-pointer active:scale-90 `}>
                <ChevronLeft />
            </button>

            <div className="w-fit p-2 relative">
                <div
                    className={`w-25 h-25 md:w-25 md:h-25 flex justify-center items-center border ${theme.border} `}
                >
                    {!(previewFoto || perfil.usuario.foto_url) ? (
                        <User size={32} />
                    ) : (
                        <img
                            src={previewFoto || perfil.usuario.foto_url}
                            className="w-full h-full object-cover"
                            alt=""
                        />
                    )}
                </div>

                <input
                    type="file"
                    onChange={(e) => {
                        const file = e.target.files[0];
                        if (!file) return;

                        setFotoSelecionada(file);
                        setPreviewFoto(URL.createObjectURL(file));
                    }}
                    accept="image/png, image/jpeg"
                    id="foto-input"
                    className="hidden"
                />

                <label htmlFor="foto-input" className={`${theme.button} z-90 p-2.5 absolute bottom-0 right-0 rounded-full ${theme.buttonHover} border ${theme.border} transition-all hover:cursor-pointer hover:-translate-y-0.5 `}>
                    <SquarePen size={15}/>
                </label>
            </div>

            <div className="w-full max-w-sm flex flex-col gap-4">
                <BaseInput name={"nome"} error={tentouSalvar ? erros.nome : ""} tentouSalvar={tentouSalvar} value={valores.nome} theme={theme} onChange={onChange} className={"px-4 py-3.5"}/>
                <BaseInput name={"bio"} error={tentouSalvar ? erros.bio :  ""} value={valores.bio} theme={theme} onChange={onChange} className={"px-4 py-3.5"}/>
            </div>

            <div className="w-full flex gap-5 justify-center">

                <button onClick={() => setEditando(false)} className={`px-5 py-4 border ${theme.border} transition-all hover:bg-red-400/20 hover:cursor-pointer`}>
                    Cancelar 
                </button>
                
                <button onClick={async () => {

                    setTentouSalvar(true)
                    if (formularioInvalido) return

                    const respostaNome = await editarNome(perfil.usuario.id, valores.nome, token)
                    if (!respostaNome.ok) {
                        return
                    }
                    
                    const respostaBio = await editarBio(perfil.usuario.id, valores.bio, token)
                    if(!respostaBio.ok) {
                        return
                    }

                    let fotoUrl = perfil.usuario.foto_url;
                    if (fotoSelecionada) {
                        const respostaFoto = await editarFoto(perfil.usuario.id, fotoSelecionada, token);
                        if (!respostaFoto.ok) {
                            return;
                        }

                        const dataFoto = await respostaFoto.json();
                        fotoUrl = dataFoto.foto_url;
                    }

                    setPerfil((perfilAtual) => ({
                        ...perfilAtual,
                        usuario: {
                            ...perfilAtual.usuario,
                            nome: valores.nome,
                            bio: valores.bio,
                            foto_url: fotoUrl,
                        },
                    }))
                    setEditando(false)
                }} className={`px-5 py-4 border ${theme.border} transition-all hover:bg-green-400/20 hover:cursor-pointer`}>
                    Salvar
                </button>

            </div>
    
            
        </div>
    </div>
    )
}

export default ModalEditPerfil