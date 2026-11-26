import { LoaderCircle, Trash2, X } from "lucide-react";

function ModalConfirmation({
    theme,
    titulo = "Você deseja excluir este conteúdo?",
    confirmarTexto = "Excluir",
    confirmar,
    cancelar,
    carregando = false,
}) {
    return (
        <div className="fixed inset-0 z-110 flex justify-center items-center px-4 bg-black/50">
            <div
                role="alertdialog"
                aria-modal="true"
                aria-labelledby="confirmation-title"
                className={`w-full z-100 flex flex-col gap-6 relative max-w-md p-6 ${theme?.bg ?? "bg-white"} ${theme?.text ?? "text-black"} border ${theme?.border ?? "border-black/20"} rounded-lg shadow-xl`}
            >
                <button
                    type="button"
                    onClick={cancelar}
                    disabled={carregando}
                    aria-label="Fechar confirmação"
                    className={`absolute top-4 right-4 p-2 rounded-full border ${theme?.border ?? "border-black/20"} ${theme?.buttonHover ?? "hover:bg-neutral-200"} disabled:opacity-50 disabled:cursor-not-allowed`}
                >
                    <X size={18} />
                </button>

                <div className="flex flex-col items-center gap-3 pt-2 text-center">
                    <div className="w-12 h-12 flex items-center justify-center rounded-full bg-red-500/15 text-red-500">
                        <Trash2 size={22} />
                    </div>
                    <p id="confirmation-title" className="text-xl font-semibold pr-2 font-[Space_Mono]">
                        {titulo}
                    </p>
                    <p className={theme?.textHover ?? "text-black/60"}>
                        Esta ação não poderá ser desfeita.
                    </p>
                </div>

                <div className="flex justify-center gap-3">
                    <button
                        type="button"
                        onClick={cancelar}
                        disabled={carregando}
                        className={`px-5 py-2.5 rounded-md border ${theme?.border ?? "border-black/20"} ${theme?.buttonHover ?? "hover:bg-neutral-200"} disabled:opacity-50 disabled:cursor-not-allowed`}
                    >
                        Cancelar
                    </button>
                    <button
                        type="button"
                        onClick={confirmar}
                        disabled={carregando}
                        className="min-w-28 flex justify-center items-center gap-2 px-5 py-2.5 text-white rounded-md bg-red-600 hover:bg-red-700 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                        {carregando && <LoaderCircle size={18} className="animate-spin" />}
                        {carregando ? "Excluindo..." : confirmarTexto}
                    </button>
                </div>
            </div>
        </div>
    )
}

export default ModalConfirmation