import { useContext, useEffect, useRef, useState } from "react";
import PostsSection from "./components/features/PostsSection";

import {
  buscarPerfil,
  carregarPosts,
  criarPost,
  deletarPosts,
  editarPost,
  validarToken,
} from "./services/api";
import { useNavigate } from "react-router";
import { Header } from "./components/layout/Header";
import { jwtDecode } from "jwt-decode";
import ModalConfirmation from "./components/ui/ModalConfirmation";
import { ThemeContext } from "./context/ThemeContext";
import LoadingScreen from "./components/LoadingScreen";
import Notification from "./components/ui/feedback/Notification";
import { Send, X } from "lucide-react";
import ModalAddPost from "./components/ui/ModalAddPost";
import { toast } from "react-toastify";

function App() {

  const [posts, setPosts] = useState([]);
  const [modal, setModal] = useState(false);
  const [modalDelete, setModalDelete] = useState(false);

  const { theme, isDark } = useContext(ThemeContext)

  const navigate = useNavigate();

  const [currentPost, setCurrentPost] = useState();

  const [tituloPost, setTituloPost] = useState("");
  const [descricaoPost, setDescricaoPost] = useState("");

  const [modo, setModo] = useState("adicionar");

  const [tentouEnviar, setTentouEnviar] = useState(false);

  const [userLogged, setUserLogged] = useState({});
  const [fotoUrl, setFotoUrl] = useState('')

  const [carregando, setCarregando] = useState(true)
  const [enviandoPost, setEnviandoPost] = useState(false)
  const enviandoPostRef = useRef(false)
  const [excluindoPost, setExcluindoPost] = useState(false)

  function cleanStates() {
    setCurrentPost();
    setTituloPost("");
    setDescricaoPost("");
    setTentouEnviar(false);
    setModo("adicionar");
  }

  const carregarPostagens = async () => {
    const token = localStorage.getItem('token')
    const postagens = await carregarPosts(token);
    console.log(postagens)
    setPosts(postagens);
  };

  const carregarInformacoes = async (id, token) => {
    
    const response = await buscarPerfil(id, token)

    if(!response.ok) {
        const data = await response.json()
        navigate('/erro', { state: {message: data.message, destino: '/login' } })
        return
    }
    
    const data = await response.json()
    setUserLogged(data.usuario)  
    setFotoUrl(data.usuario.foto_url)

  }

  const verificarAutenticacao = async () => {
    const token = localStorage.getItem("token");
    
    if (token) {
      const usuarioLogado = jwtDecode(token);
      const response = await validarToken(token);
      
      if (response.ok) {
        await carregarInformacoes(usuarioLogado.id, token)
        setCarregando(false)
      } else {
        setCarregando(false)
        localStorage.removeItem("token");
        navigate("/login");
      }
    } else {
      setCarregando(false)
      navigate("/login");
    }


  };
  
  async function handleSubmitPost() {

    if (enviandoPostRef.current) return

    const token = localStorage.getItem("token");

    if (tituloPost.trim() === "" || descricaoPost.trim() === "") {
      setTentouEnviar(true);
      return;
    }

    setTentouEnviar(false);
    enviandoPostRef.current = true;
    setEnviandoPost(true);

    try {
      if (modo === "adicionar") {
        await criarPost(tituloPost, descricaoPost, token);
        toast.success("Publicação criada com sucesso!");
      } else {
        await editarPost(
          currentPost.id,
          tituloPost,
          descricaoPost,
          token,
        );
        toast.success("Publicação editada com sucesso!");
      }

      await carregarPostagens();
      setModal(false);
      cleanStates();
    } catch (error) {
      toast.error("Não foi possível salvar a publicação.");
    } finally {
      enviandoPostRef.current = false;
      setEnviandoPost(false);
    }
  }

  useEffect(() => {
    verificarAutenticacao();
  }, []);
  
  useEffect(() => {
    carregarPostagens();
  }, []);
  
  const fecharModal = () => {
    setModal(false);
    cleanStates();
  }

  const abrirModal = () => {
    setModal(true);
    cleanStates();
  }


  return carregando ? (
    <LoadingScreen theme={theme} isDark={isDark}/>
  ) : (
    <div className={`w-full min-h-screen flex flex-col relative ${theme.bg} transition-all`}>

      <Notification />
      
      <Header userLogged={userLogged} fotoUrl={fotoUrl} />

      {modalDelete && (
        <ModalConfirmation
          theme={theme}
          titulo="Deseja excluir esta postagem?"
          confirmarTexto="Excluir postagem"
          carregando={excluindoPost}
          confirmar={async () => {
            if (excluindoPost) return;

            setExcluindoPost(true);
            try {
              const token = localStorage.getItem("token");
              await deletarPosts(currentPost.id, token);
              await carregarPostagens();
              setModalDelete(false);
              toast.success("Postagem excluída.");
            } catch (error) {
              toast.error("Não foi possível excluir a postagem.");
            } finally {
              setExcluindoPost(false);
            }
          }}
          cancelar={() => {
            if (!excluindoPost) setModalDelete(false);
          }}
        />
      )}

      {modal && (
        <ModalAddPost
          theme={theme}
          modo={modo}
          onClose={fecharModal}
          tituloPost={tituloPost}
          setTituloPost={setTituloPost}
          descricaoPost={descricaoPost}
          setDescricaoPost={setDescricaoPost}
          tentouEnviar={tentouEnviar}
          enviando={enviandoPost}
          onSubmit={handleSubmitPost}
        />
      )}

      <PostsSection
        userLogged={userLogged}
        setModalDelete={setModalDelete}
        posts={posts}
        setTituloPost={setTituloPost}
        setDescricaoPost={setDescricaoPost}
        setModal={setModal}
        setModo={setModo}
        setCurrentPost={setCurrentPost}
        carregarPostagens={carregarPostagens}
        onCreatePost={abrirModal}
      />
    </div>
  )
    
  
}

export default App;
