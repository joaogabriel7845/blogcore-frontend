import { use, useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import {
  buscarPerfil,
  deixarDeSeguirUsuario,
  editarBio,
  editarFoto,
  seguirUsuario,
} from "../../services/api";
import MyPosts from "../../components/MyPosts";
import { ThemeContext } from "../../context/ThemeContext";
import { jwtDecode } from "jwt-decode";
import LoadingScreen from "../../components/LoadingScreen";
import {
  ChevronLeft,
  MessageSquare,
  SquarePen,
  User,
  UserRoundMinus,
  UserRoundPlus,
} from "lucide-react";
import ModalEditPerfil from "../../components/ui/ModalEditPerfil";

function PerfilUser() {
  const { id } = useParams();
  const { theme, isDark } = useContext(ThemeContext);
  const token = localStorage.getItem("token");
  const usuarioLogado = jwtDecode(token);

  const editavel = Number(id) === usuarioLogado.id;
  const [editando, setEditando] = useState(false);

  const [perfil, setPerfil] = useState({
    usuario: {},
    postsUser: [],
    seguindo: false,
    quantSeguidores: 0,
    quantSeguindo: 0,
  })
  
  const [carregando, setCarregando] = useState(true);

  const navigate = useNavigate();

  const [valores, setValores] = useState({
    nome: "",
    bio: "",
  });

  const atualizarCampo = (e) => {
    const { name, value } = e.target;
    setValores((valoresAnteriores) => ({
      ...valoresAnteriores,
      [name]: value,
    }));
  };

  const carregarInformacoes = async () => {
    const response = await buscarPerfil(id, token);

    if (!response.ok) {
      const data = await response.json();
      navigate("/erro", { state: { message: data.message, destino: "/app" } });
      return;
    }

    const data = await response.json();

    setPerfil({
      usuario: data.usuario,
      postsUser: data.postsUser,
      seguindo: data.seguindo,
      quantSeguidores: data.totalSeguidores,
      quantSeguindo: data.totalSeguindo,
    })
    setValores({
      nome: data.usuario.nome ?? "",
      bio: data.usuario.bio ?? "",
    });

    
    setCarregando(false);
  };


  useEffect(() => {
    carregarInformacoes();
  }, []);

  return carregando ? (
    <LoadingScreen theme={theme} isDark={isDark} />
  ) : (
    <div
      className={`w-full h-screen flex flex-col gap-10 p-5 md:p-20 ${theme.bg} ${theme.text}`}
    >
      {editando && (
        <ModalEditPerfil
          theme={theme}
          perfil={perfil}
          setPerfil={setPerfil}
          valores={valores}
          onChange={atualizarCampo}
          setEditando={setEditando}
          editarFoto={editarFoto}
        />
      )}

      <button
        onClick={() => navigate("/app")}
        className={`transition-all w-fit p-2 flex justify-center items-center gap-2 border border-transparent ${theme.borderHover} hover:cursor-pointer`}
      >
        <ChevronLeft />
        <p className="text-sm font-[Space_Mono]">Voltar</p>
      </button>

      <div className="flex flex-col md:flex-row items-center gap-4">
        <div className="relative flex justify-center">
          <div
            className={`w-25 h-25 md:w-35 md:h-35 flex justify-center items-center  border ${theme.border} overflow-hidden `}
          >
            {!perfil.usuario.foto_url ? (
              <User size={32} />
            ) : (
              <img
                src={perfil.usuario.foto_url}
                className="w-full h-full object-cover"
                alt=""
              />
            )}
          </div>
        </div>

        <div className="h-35 flex flex-col gap-2">
          <h1 className="text-2xl font-semibold text-center md:text-left ">
            {perfil.usuario.nome}
          </h1>

          <div className="flex gap-4">
            <p>posts {perfil.postsUser.length}</p>
            <p>seguidores {perfil.quantSeguidores}</p>
            <p>seguindo {perfil.quantSeguindo}</p>
          </div>
          <div className="flex justify-center md:justify-normal gap-2">
            <p className="text-sm font-bold">
              {perfil.usuario.bio === "" ? "Nenhuma bio" : perfil.usuario.bio}
            </p>
          </div>

          {editavel && (
            <button
              onClick={() => setEditando(true)}
              className={`flex h-full justify-center items-center gap-2 px-4 py-2 border ${theme.border} hover:cursor-pointer ${theme.buttonHover} `}
            >
              <SquarePen size={15} />
              Editar perfil
            </button>
          )}

          {!editavel && (
            <div className="h-full flex gap-2">
              {perfil.seguindo ? (
                <button
                  onClick={async () => {
                    await deixarDeSeguirUsuario(perfil.usuario.id, token);
                    carregarInformacoes()
                  }}
                  className={`flex justify-center items-center gap-2 px-4 py-2 border ${theme.border} ${theme.buttonUnfollow} hover:cursor-pointer `}
                >
                  <UserRoundMinus size={15} />
                  Deixar de seguir
                </button>
              ) : (
                <button
                  onClick={async () => {
                    await seguirUsuario(perfil.usuario.id, token);
                    carregarInformacoes()
                  }}
                  className={`flex justify-center items-center gap-2 px-4 py-2 border ${theme.border} ${theme.buttonHover} hover:cursor-pointer `}
                >
                  <UserRoundPlus size={15} />
                  Seguir
                </button>
              )}

              <button
                className={`flex justify-center items-center gap-2 px-4 py-2 border ${theme.border} ${theme.buttonHover} hover:cursor-pointer `}
              >
                <MessageSquare size={15} />
                Enviar mensagem
              </button>
            </div>
          )}

          {/* {editavel ? (
            <div>
              {editando ? (
                <div className="flex gap-2">
                  <input
                    onChange={(e) => setBio(e.target.value)}
                    value={bio}
                    type="text"
                    className="outline-0 border-b"
                  />
                  <button
                    onClick={async () => {
                      await editarBio(usuario.id, bio, token);
                      setEditando(false);
                      await carregarInformacoes();
                    }}
                    className={`hover:cursor-pointer border border-transparent ${theme.borderHover} px-1.5 py-1 `}
                  >
                    <Check size={16}/>
                  </button>
                </div>
              ) : (
                <div className="flex gap-2">
                  <p>{usuario.bio === "" ? "Nenhuma bio" : usuario.bio}</p>
                  <button
                    onClick={() => {
                      setEditando(true);
                      setBio(usuario.bio);
                    }}
                    className="hover:cursor-pointer"
                  >
                    <Pen size={16}/>
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div>
              <p>{usuario.bio || "Nenhuma bio"}</p>
            </div>
          )} */}
        </div>
      </div>

      <MyPosts posts={perfil.postsUser} />
    </div>
  );
}

export default PerfilUser;
