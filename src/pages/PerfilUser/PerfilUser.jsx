import { useContext, useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router";
import { buscarPerfil, editarBio, editarFoto } from "../../services/api";
import MyPosts from "../../components/MyPosts";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faAngleLeft,
  faCheck,
  faPen,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import { ThemeContext } from "../../context/ThemeContext";
import { jwtDecode } from "jwt-decode";

function PerfilUser() {
  const { id } = useParams();
  const token = localStorage.getItem("token");
  const usuarioLogado = jwtDecode(token);
  const editavel = Number(id) === usuarioLogado.id;

  const [postsUser, setPostsUser] = useState([]);
  const [usuario, setUsuario] = useState({});
  const [bio, setBio] = useState("");
  const [editando, setEditando] = useState(false);

  const { theme } = useContext(ThemeContext);

  const navigate = useNavigate();

  const carregarInformacoes = async () => {
    const response = await buscarPerfil(id, token);

    if (!response.ok) {
      const data = await response.json();
      navigate("/erro", { state: { message: data.message, destino: "/app" } });
      return;
    }

    const data = await response.json();

    setUsuario(data.usuario);
    setPostsUser(data.postsUser);
  };

  useEffect(() => {
    carregarInformacoes();
  }, []);

  return (
    <div
      className={`w-full h-screen flex flex-col gap-10 p-5 md:p-20 ${theme.bg} ${theme.text}`}
    >
      <button
        onClick={() => navigate("/app")}
        className={`transition-all w-fit p-2 flex justify-center items-center gap-2 border border-transparent ${theme.borderHover} hover:cursor-pointer`}
      >
        <FontAwesomeIcon icon={faAngleLeft} />
        <p className="text-sm font-[monospace]">Voltar</p>
      </button>

      <div className="flex items-center gap-4">
        <div className="relative flex justify-center">
          <div className="w-20 h-20 flex justify-center items-center rounded-full border overflow-hidden">
            {!usuario.foto_url ? (
              <FontAwesomeIcon icon={faUser} fontSize={32} />
            ) : (
              <img
                src={usuario.foto_url}
                className="w-full h-full object-cover"
                alt=""
              />
            )}
          </div>

          {editavel && (
            <>
              <input
                type="file"
                onChange={async (e) => {
                  const file = e.target.files[0];
                  const response = await editarFoto(usuario.id, file, token);
                  if (!response.ok) {
                    return;
                  }

                  const data = await response.json();
                  setUsuario({ ...usuario, foto_url: data.foto_url });
                }}
                accept="image/png, image/jpeg"
                id="foto-input"
                className="hidden"
              />
              <label
                htmlFor="foto-input"
                className="transition-all mt-1 absolute top-full font-[monospace] opacity-70 hover:opacity-100 hover:underline hover:cursor-pointer"
              >
                Editar
              </label>
            </>
          )}


        </div>

        <div className="flex flex-col gap-2 font-[monospace]">
          <h1 className="text-2xl font-semibold ">{usuario.nome}</h1>

          <div className="flex gap-4">
            <p>posts {postsUser.length}</p>
            <p>seguidores 0</p>
            <p>seguindo 0</p>
          </div>

          {editavel ? (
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
                      const token = localStorage.getItem("token");
                      await editarBio(usuario.id, bio, token);
                      setEditando(false);
                      await carregarInformacoes();
                    }}
                    className={`hover:cursor-pointer border border-transparent ${theme.borderHover} px-1.5 py-1 `}
                  >
                    <FontAwesomeIcon icon={faCheck} />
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
                    <FontAwesomeIcon icon={faPen} />
                  </button>
                </div>
              )}
            </div>
          ) : (
            <div>
              <p>{usuario.bio || "Nenhuma bio"}</p>
            </div>
          )}
        </div>
      </div>

      <MyPosts posts={postsUser} />
    </div>
  );
}

export default PerfilUser;
