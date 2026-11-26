import { useContext, useState } from "react"
import Form from "../../components/Form"
import { registrar } from "../../services/api"
import { Link, useNavigate } from "react-router"
import { ThemeContext } from "../../context/ThemeContext"
import { useForm } from "react-hook-form"

function Register() {

    const navigate = useNavigate()

    const { theme, isDark } = useContext(ThemeContext)

    const {
        register,
        handleSubmit: submitForm,
        watch,
    } = useForm({
        defaultValues: {
            nome: "",
            email: "",
            senha: "",
            confirmarSenha: "",
        },
    })

    const nome = watch("nome");
    const email = watch("email");
    const senha = watch("senha");
    const confirmarSenha = watch("confirmarSenha");
    
    // const [nome, setNome] = useState('')
    // const [email, setEmail] = useState('')
    // const [senha, setSenha] = useState('')

    const [error, setError] = useState('')

    const [carregando, setCarregando] = useState(false)

    const formularioValido = nome.trim() !== "" && senha.length >= 8 && senha.trim() !== "" && confirmarSenha.trim() !== "" && senha === confirmarSenha

    const [verSenha, setVerSenha] = useState(false)

    async function onRegister({nome, email, senha}) {            

        if(!formularioValido) {
            return
        }

       try {
            setCarregando(true)

            const response = await registrar(nome, email, senha)

            if (response.ok) {
                navigate('/login')
            } else {
                const data = await response.json()
                setError(data.message)
            }
       } catch (error) {
            setError('Não foi possível conectar ao servidor.')
       } finally {
            setCarregando(false)
       }
        
        
    }

    
    
    return (
        <div className={`w-full min-h-screen flex justify-center p-5 ${theme.bg} ${theme.text}`}>

            <div className="w-full flex flex-col gap-5 justify-center items-center">

                <div className="flex flex-col gap-2 p-5">
                    <h1 className="text-3xl font-semibold">Bem-vindo ao BlogCore</h1>
                    <p className="text-center font-light">Aprenda junto com outras pessoas</p>
                </div>

                <Form 
                    register={register}
                    mode={"register"} 
                    isDark={isDark} 
                    verSenha={verSenha} 
                    setVerSenha={setVerSenha} 
                    carregando={carregando} 
                    error={error} 
                    setError={setError} 
                    formularioValido={formularioValido} 
                    handleSubmit={submitForm(onRegister)} 
                    email={email} 
                    nome={nome} 
                    senha={senha} 
                    confirmarSenha={confirmarSenha}
                />

                <span className="font-light text-gray-600">Já possuí uma conta ? <Link className="text-blue-400 hover:underline" to={"/login"}>Login</Link> </span>
            </div>

        </div>
    )
}

export default Register