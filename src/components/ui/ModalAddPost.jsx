import { LoaderCircle, Send, X } from "lucide-react";
import { useEffect } from "react";

function ModalAddPost({
  theme,
  modo,
  onClose,
  tituloPost,
  setTituloPost,
  descricaoPost,
  setDescricaoPost,
  tentouEnviar,
  enviando,
  onSubmit,
}) {
  useEffect(() => {
    const fecharComEscape = (event) => {
      if (event.key === "Escape" && !enviando) onClose();
    };

    window.addEventListener("keydown", fecharComEscape);
    return () => window.removeEventListener("keydown", fecharComEscape);
  }, [onClose, enviando]);

  return (
    <div className="fixed inset-0 z-90 flex justify-center items-center bg-black/50">
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="post-modal-title"
        className={`w-[calc(100%-2rem)] z-100 flex flex-col gap-5 relative max-w-2xl p-5 sm:p-7 ${theme.bg} ${theme.text} rounded-lg shadow-xl border ${theme.border} overflow-hidden`}
      >
        <button
          type="button"
          onClick={onClose}
          disabled={enviando}
          aria-label="Fechar modal"
          className={`absolute top-5 right-5 flex justify-center items-center w-9 h-9 rounded-full border ${theme.border} ${theme.buttonHover} disabled:opacity-50 disabled:cursor-not-allowed hover:cursor-pointer`}
        >
          <X size={20} />
        </button>

        <h1 id="post-modal-title" className="text-2xl pr-12 font-semibold">
          {modo === "adicionar" ? "Nova publicação" : "Editar publicação"}
        </h1>

        <div className="flex flex-col gap-3">
          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium">Título</span>
            <input
              autoFocus
              onChange={(e) => setTituloPost(e.target.value)}
              value={tituloPost}
              maxLength={100}
              className={`w-full px-4 py-3 border ${theme.border} ${theme.bgHeader} ${theme.text} rounded-md outline-none transition-all ${
                tentouEnviar && tituloPost.trim() === ""
                  ? "ring-2 ring-red-500"
                  : "focus:ring-2 focus:ring-blue-500"
              }`}
              placeholder="Digite o título da publicação"
              type="text"
            />
          </label>

          {tentouEnviar && tituloPost.trim() === "" && (
            <p className="text-sm text-red-500">Informe um título.</p>
          )}

          <label className="flex flex-col gap-2">
            <span className="text-sm font-medium">Descrição</span>
            <textarea
              onChange={(e) => setDescricaoPost(e.target.value)}
              value={descricaoPost}
              maxLength={500}
              rows={6}
              className={`w-full resize-none px-4 py-3 border ${theme.border} ${theme.bgHeader} ${theme.text} rounded-md outline-none transition-all ${
                tentouEnviar && descricaoPost.trim() === ""
                  ? "ring-2 ring-red-500"
                  : "focus:ring-2 focus:ring-blue-500"
              }`}
              placeholder="O que você gostaria de compartilhar?"
            />
          </label>

          {tentouEnviar && descricaoPost.trim() === "" && (
            <p className="text-sm text-red-500">Informe uma descrição.</p>
          )}
        </div>

        <div className="flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={enviando}
            className={`px-5 py-2.5 rounded-md border ${theme.border} ${theme.buttonHover} disabled:opacity-50 disabled:cursor-not-allowed hover:cursor-pointer`}
          >
            Cancelar
          </button>
          <button
            type="button"
            onClick={onSubmit}
            disabled={enviando}
            className="min-w-32 justify-center px-5 py-2.5 text-white rounded-md bg-blue-600 flex gap-2 items-center shadow-md transition-all disabled:opacity-70 disabled:cursor-not-allowed hover:cursor-pointer hover:bg-blue-700"
          >
            {enviando ? (
              <>
                <LoaderCircle size={18} className="animate-spin" />
                <span className="font-medium">Salvando...</span>
              </>
            ) : (
              <>
                <span className="font-medium">
                  {modo === "adicionar" ? "Publicar" : "Salvar"}
                </span>
                <Send size={18} />
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}

export default ModalAddPost;
