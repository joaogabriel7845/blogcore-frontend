import { OrbitProgress } from "react-loading-indicators"
import SubmitButton from "./ui/buttons/SubmitButton"
import AuthInput from "./ui/inputs/AuthInput"

function Form({ mode, isDark, register, onSubmit, carregando, error, setError, senha, verSenha, confirmarSenha, handleSubmit, formularioValido}) {

    if (mode === "register") {
        return (
            <form onSubmit={handleSubmit} className="w-full flex flex-col gap-3 justify-center items-center">
                <AuthInput inputProps={register("nome")} mode="normal" name={"Nome"}/>
                <AuthInput inputProps={register("email", {
                    required: "Informe seu e-mail.",
                    pattern: {
                        value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                        message: "Informe um e-mail válido.",
                    },
                })} type={"email"} mode="normal" name={"E-mail"}/>

                <AuthInput inputProps={register("senha")} verSenha={verSenha} mode="password" name={"Senha"}/>
                <AuthInput inputProps={register("confirmarSenha")} verSenha={verSenha} mode="password" name={"Confirme a sua senha"} className={confirmarSenha.trim() === "" && confirmarSenha != senha ? "focus:ring focus:ring-red-500" : "ring-0"}/>

                {senha.length > 0 && senha.length < 8 &&
                    <span className="px-3 py-2 bg-red-500/10 text-red-500 border border-red-500/40 rounded-md">Sua senha deve ter no mínimo 8 carácteres</span>
                }

                {error != '' &&
                    <span className="px-3 py-2 bg-red-500/10 text-red-500 border border-red-500/40 rounded-md">{error}</span>
                }

                {carregando &&
                    <OrbitProgress color={isDark ? "#fff" : "#000"} size="small" text="" textColor="" />
                }

                <SubmitButton modo={"register"} disabled={!formularioValido}/>
                
            </form>
        )
    } else {
        return (
            <form onSubmit={onSubmit} className="w-full flex flex-col gap-3 justify-center items-center">

                <AuthInput onChange={() => setError('')} inputProps={register("email")} mode="normal" name={"E-mail"}/>
                <AuthInput onChange={() => setError('')} verSenha={verSenha} inputProps={register("senha")} mode="password" name={"Senha"}/>

                {error != '' &&
                    <span className="px-3 py-2 bg-red-500/10 text-red-500 border border-red-500/40 rounded-md">{error}</span>
                }

                {carregando &&
                    <OrbitProgress color={isDark ? "#fff" : "#000"} size="small" text="" textColor="" />
                }

                <SubmitButton modo={"login"}/>
            </form>
        )
    }
}

export default Form