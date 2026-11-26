import { useEffect, useRef } from "react";
import EditPost from "./EditPost";
import DeletePost from "./DeletePost";
import SavePost from "./SavePost";

function PostOptionsMenu({ isOpen, onClose, theme, post, editable, setModal, setModalDelete, setCurrentPost, setTituloPost, setDescricaoPost, setModo }) {
  const menuRef = useRef(null);

  useEffect(() => {
  function handleClickFora(event) {
    if (isOpen && menuRef.current && !menuRef.current.contains(event.target)) {
      onClose();
    }
  }

  document.addEventListener("click", handleClickFora);
  return () => document.removeEventListener("click", handleClickFora);
}, [isOpen, onClose]);

  return (
    <div
      ref={menuRef}
      className={`${isOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-2 pointer-events-none"} z-50 transition-all mt-1.5 flex flex-col absolute top-full right-0 rounded-md shadow-2xl ${theme.bg} border ${theme.border} text-sm font-[Space_Mono]`}
    >
      {editable ?
        <>
          <EditPost
            theme={theme}
            onClick={() => {
              setModo("editar");
              setModal(true);
              setCurrentPost(post);
              setTituloPost(post.titulo);
              setDescricaoPost(post.descricao);
            }}
          />
          <div className={`border-t ${theme.border}`}>
            <DeletePost
              theme={theme}
              onClick={async () => {
                setCurrentPost(post)
                setModalDelete(true)
              }}
            />
          </div>
        </>

        :
        <>
          <SavePost
            theme={theme}
          />
        
        </>
      }
    </div>
  );
}

export default PostOptionsMenu;