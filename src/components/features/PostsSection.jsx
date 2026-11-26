import {
  buscarComentarios,
  carregarPosts,
  criarComentario,
  curtirPostagem,
  deletarPosts,
  excluirComentario,
} from "../../services/api";
import { createRef, useCallback, useContext, useEffect, useState } from "react";
import { ThemeContext } from "../../context/ThemeContext";
import { useNavigate } from "react-router";
import OptionsPostButton from "../ui/buttons/posts/OptionsPostButton";
import PostOptionsMenu from "../ui/buttons/posts/PostOptionsMenu";
import {
  Calendar,
  Forward,
  LoaderCircle,
  MessageCircle,
  Pen,
  PenLine,
  Reply,
  ThumbsDown,
  ThumbsUp,
  Trash,
  TriangleAlert,
  User,
} from "lucide-react";
import BaseInput from "../ui/inputs/BaseInput";
import { toast } from "react-toastify";
import ModalConfirmation from "../ui/ModalConfirmation";

function PostsSection({
  userLogged,
  posts,
  setTituloPost,
  setDescricaoPost,
  setModal,
  setModalDelete,
  setModo,
  setCurrentPost,
  carregarPostagens,
  onCreatePost,
}) {
  const { theme } = useContext(ThemeContext);

  const token = localStorage.getItem("token");

  const [currentPostId, setCurrentPostId] = useState(null);
  const [currentPostComment, setCurrentPostComment] = useState(null);


  const [tentouEnviarComentario, setTentouEnviarComentario] = useState(false)
  const [enviandoComentario, setEnviandoComentario] = useState(false)

  const [comentando, setComentando] = useState(false);
  const [comentario, setComentario] = useState("");

  const [comentarios, setComentarios] = useState([]);
  const [excluindoComentarioId, setExcluindoComentarioId] = useState(null);
  const [comentarioParaExcluir, setComentarioParaExcluir] = useState(null);

  const handleClickMenu = useCallback(() => {
    setCurrentPostId(null);
  });

  const navigate = useNavigate();

  const rtf = new Intl.RelativeTimeFormat("pt-BR", { numeric: "auto" });

  const recarregarComentarios = async (postId, token) => {
    const comments = await buscarComentarios(postId, token);
    await carregarPostagens();
    setComentarios(comments);
  };

  const handleSubmitComment = async (event, postId) => {
    event.preventDefault()
    setEnviandoComentario(true)

    try {
      await criarComentario(postId, token, comentario);
      setComentario("");
      await recarregarComentarios(postId, token);
    } catch (error) {
      toast.error(error.message)
    } finally {
      setEnviandoComentario(false)

    }
  }

  function formatarData(data) {
    const timestamp = Date.now();

    const post = new Date(data).getTime();

    const diferenca = (timestamp - post) / 1000;

    if (diferenca < 60) {
      return "Agora mesmo";
    }

    if (diferenca < 3600) {
      const minutos = Math.floor(diferenca / 60);
      return `${minutos}m`;
    }

    if (diferenca < 86400) {
      const hora = Math.floor(diferenca / 3600);
      return `${hora}h`;
    }

    if (diferenca < 604800) {
      const dias = Math.floor(diferenca / 86400);
      return `${dias}d`;
    }

    if (diferenca < 2592000) {
      const semanas = Math.floor(diferenca / 604800);
      return `${semanas} sem`;
    }

    if (diferenca < 31536000) {
      const ano = Math.floor(diferenca / 2592000);
      return `${ano} ano atrás`;
    }
  }

  return (
    <div className={`w-full flex flex-col flex-1 p-5 pt-25 ${theme.text}`}>
      {comentarioParaExcluir && (
        <ModalConfirmation
          theme={theme}
          titulo="Deseja excluir este comentário?"
          confirmarTexto="Excluir comentário"
          carregando={excluindoComentarioId === comentarioParaExcluir.id}
          confirmar={async () => {
            if (excluindoComentarioId) return;

            setExcluindoComentarioId(comentarioParaExcluir.id);

            try {
              await excluirComentario(
                comentarioParaExcluir.postId,
                comentarioParaExcluir.id,
                token,
              );
              await recarregarComentarios(comentarioParaExcluir.postId, token);
              setComentarioParaExcluir(null);
              toast.success("Comentário excluído.");
            } catch (error) {
              toast.error("Não foi possível excluir o comentário.");
            } finally {
              setExcluindoComentarioId(null);
            }
          }}
          cancelar={() => {
            if (!excluindoComentarioId) setComentarioParaExcluir(null);
          }}
        />
      )}

      <button
        type="button"
        onClick={onCreatePost}
        className={`w-full max-w-2xl mx-auto mb-6 p-4 flex items-center gap-3 rounded-lg border ${theme.border} ${theme.bgHeader} text-left transition-all shadow-sm ${theme.buttonHover} hover:cursor-pointer`}
      >
        <div
          className={`w-11 h-11 shrink-0 flex justify-center items-center rounded-full overflow-hidden border ${theme.border}`}
        >
          {!userLogged.foto_url ? (
            <User size={20} />
          ) : (
            <img
              src={userLogged.foto_url}
              className="w-full h-full object-cover"
              alt=""
            />
          )}
        </div>

        <div
          className={`flex-1 px-4 py-3 rounded-full border ${theme.border} ${theme.textHover}`}
        >
          <span className="text-sm">Compartilhe algo com a comunidade...</span>
        </div>

        <span
          className={`hidden sm:flex shrink-0 items-center gap-2 px-4 py-2.5 rounded-full ${theme.button}`}
        >
          <PenLine size={17} />
          Criar
        </span>
      </button>

      {posts.length === 0 ? (
        <div
          className={`w-full flex flex-col gap-2 flex-1 border ${theme.border} justify-center items-center`}
        >
          <TriangleAlert size={64} className="text-red-400" />
          <h1 className="text-3xl font-medium text-gray-400">Sem postagens</h1>
        </div>
      ) : (
        <div className="w-full min-h-full flex flex-col justify-center items-center gap-6">
          {posts.map((p) => (
            <div
              key={p.id}
              className={`w-full max-w-2xl relative flex flex-col justify-between rounded-md border ${theme.border}`}
            >
              <div
                className={`flex relative justify-between items-center p-3 `}
              >
                <div className="flex flex-col gap-3">
                  <div
                    onClick={() => navigate(`/perfil/${p.usuario_id}`)}
                    className="flex items-center gap-3 hover:cursor-pointer"
                  >
                    <div
                      className={`w-12 h-12 shrink-0 flex justify-center items-center rounded-full overflow-hidden border ${theme.border}`}
                    >
                      {p.foto_url === "" || p.foto_url === null ? (
                        <User size={20} />
                      ) : (
                        <img
                          src={p.foto_url}
                          className="w-full h-full object-cover"
                          alt=""
                        />
                      )}
                    </div>

                    <div className="flex flex-col">
                      <button
                        onClick={() => navigate(`/perfil/${p.usuario_id}`)}
                        className="text-left font-semibold hover:cursor-pointer hover:underline"
                      >
                        {p.nome}
                      </button>

                      <div
                        className={`flex items-center gap-1 ${theme.textHover}`}
                      >
                        <Calendar size={11} />
                        <span>-</span>
                        <p className="text-[12px] font-[Space_Mono]">
                          {formatarData(p.data_criacao)}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <OptionsPostButton
                  onClick={() => {
                    setCurrentPostId(currentPostId === p.id ? null : p.id);
                  }}
                />

                <PostOptionsMenu
                  isOpen={currentPostId === p.id}
                  onClose={handleClickMenu}
                  editable={userLogged.id === p.usuario_id}
                  theme={theme}
                  post={p}
                  setModal={setModal}
                  setModalDelete={setModalDelete}
                  setCurrentPost={setCurrentPost}
                  setTituloPost={setTituloPost}
                  setDescricaoPost={setDescricaoPost}
                  setModo={setModo}
                />
              </div>

              <div className={`flex items-center flex-1 p-5  `}>
                <h1 className="text-2xl">{p.titulo}</h1>
              </div>

              <div className={`flex items-center flex-1 p-5  `}>
                <p>{p.descricao}</p>
              </div>

              <div
                className={`flex items-center flex-1 p-5 gap-5 border-t ${theme.border} `}
              >
                <button
                  className="flex justify-center items-center gap-1 hover:cursor-pointer"
                  onClick={async () => {
                    await curtirPostagem(p.id, token);
                    await carregarPostagens();
                  }}
                >
                  <ThumbsUp fill={p.usuario_curtiu ? "currentColor" : "none"} size={20}/>
                  <p>{p.total_curtidas}</p>
                </button>

                <button
                  onClick={async () => {
                    setCurrentPostComment(p.id);
                    setComentando(!comentando);
                    const comments = await buscarComentarios(p.id, token);
                    setComentarios(comments);
                  }}
                  className="flex justify-center items-center gap-1 hover:cursor-pointer"
                >
                  <MessageCircle size={20} />
                  <p>{p.total_comentarios}</p>
                </button>
              </div>

              {currentPostComment === p.id && comentando && (
                <form
                  onSubmit={(event) => handleSubmitComment(event, p.id)}
                  className={`w-full flex justify-between items-center flex-1 p-5 gap-4 border-t ${theme.border}`}
                >
                  <div className="w-full flex gap-4">
                    <div
                      className={`w-12 h-12 shrink-0 flex justify-center items-center rounded-full overflow-hidden border ${theme.border}`}
                    >
                      {userLogged.foto_url === "" ||
                      userLogged.foto_url === null ? (
                        <User size={20} />
                      ) : (
                        <img
                          src={userLogged.foto_url}
                          className="w-full h-full object-cover"
                          alt=""
                        />
                      )}
                    </div>
                    <BaseInput
                      onChange={(e) => setComentario(e.target.value)}
                      value={comentario}
                      theme={theme}
                      placeHolder={"O que deseja comentar ?"}
                      className={"px-3 py-3 text-sm"}
                    />

                    <button
                      type="submit"
                      disabled={enviandoComentario}
                      className={`flex justify-center items-center w-15 rounded-md ${theme.button} hover:cursor-pointer shadow-md ${theme.buttonHover}`}
                    >
                      {
                        enviandoComentario ? (
                          <>
                            <LoaderCircle size={18} className="animate-spin" />
                          </>
                        )
                          : (
                            <>
                              <Forward size={20} />
                            </>
                          )

                      }
                      
                    </button>
                  </div>
                </form>
              )}
              {comentarios.length != 0 &&
                currentPostComment === p.id &&
                comentando === true && (
                  <div className="flex flex-col">
                    {comentarios.map((c) => (
                      <div
                        key={c.id}
                        className={`flex gap-1 justify-between items-center border-t ${theme.border} p-3`}
                      >
                        <div className="flex gap-2 items-center">
                          <div
                            key={c.id}
                            className={`w-9 h-9 flex justify-center items-center rounded-full overflow-hidden border ${theme.border}`}
                          >
                            {c.foto_url === "" || c.foto_url === null ? (
                              <User size={20} />
                            ) : (
                              <img
                                src={c.foto_url}
                                className="w-full h-full object-cover"
                                alt=""
                              />
                            )}
                          </div>
                          <div className={`flex flex-col gap-2 ${theme.text}`}>
                            <div>
                              <p className="text-[16px] font-bold font-[Space_Mono]">
                                {c.nome} -{" "}
                                <span className="text-[10px] font-[Space_Mono]">
                                  {formatarData(c.criado_em)}
                                </span>
                              </p>
                              <p className="text-sm">{c.conteudo}</p>
                            </div>

                            <div className="flex gap-3">
                              
                              <button>
                                <ThumbsUp size={14} />
                              </button>

                              <button>
                                <Reply size={14} />
                              </button>
                              
                            </div>
                          </div>
                        </div>

                        <div className="flex gap-1 text-sm">
                            
                          
                          {
                            (Number(userLogged.id) === Number(p.usuario_id) ||
                              Number(userLogged.id) === Number(c.usuario_id)) && (
                              <button
                                onClick={() => {
                                  setComentarioParaExcluir({
                                    id: c.id,
                                    postId: p.id,
                                  });
                                }}
                                disabled={excluindoComentarioId === c.id}
                                title="Excluir"
                                className={`flex items-center gap-1 border ${theme.border} p-1 ${theme.buttonHover} disabled:opacity-50 disabled:cursor-not-allowed`}>
                                {excluindoComentarioId === c.id ? (
                                  <LoaderCircle size={16} className="animate-spin" />
                                ) : (
                                  <Trash size={16}/>
                                )}
                              </button>
                            )
                          }
                          
                          
                          {
                            Number(userLogged.id) === Number(c.usuario_id) &&
                            <button title="Editar" className={`flex items-center gap-1 border ${theme.border} p-1 ${theme.buttonHover} `}>
                              <Pen size={16}/>
                            </button>

                          }
                        </div>

                        
                      </div>
                    ))}
                  </div>
                )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default PostsSection;
