import { useNavigate } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import { useEffect, useState, useRef } from "react";
import { useAuth } from "../../hooks/useAuth";
import { NavLink, Link } from "react-router-dom";

import LoginLayout from "../Layouts/LoginLayout";
import Input from "../../components/Input";
import Button from "../../components/Button";
import { getGoogleLink } from "../../services/Auth/AuthService";
import { toast } from "sonner";

export default function Login() {
    const navigate = useNavigate();
    const { login, googleLogin } = useAuth();
    const [formData, setFormData] = useState({
        email: "",
        senha: "",
    });

    const { search } = useLocation();
    const params = new URLSearchParams(search);

    const [googleLink, setGoogleLink] = useState(null);
    const hasSentCode = useRef(false);

    useEffect(() => {
        const code = params.get('code');
        if (!code) return;
        if (hasSentCode.current) return;

        hasSentCode.current = true;

        const authGoogle = async () => {
            const response = await googleLogin(code);

            if (response) {
                toast.success("Login realizado com sucesso");
                navigate('/');
            } else {
                toast.error("Não foi possível autenticar com Google");
            }
        }

        authGoogle();
    }, [search])

    useEffect(() => {
        if (params.get('code')) return;

        const link = async () => {
            const response = await getGoogleLink();
            setGoogleLink(response.data);
        }

        link();
    }, []);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        })
    }

    const handleLogin = async (e) => {
        e.preventDefault();
        try {
            const response = await login(formData);

            if (response) {
                toast.success("Login realizado com sucesso");
                navigate('/');
            }
        } catch (error) {
            toast.error("Email ou senha inválidos");
        }
    }

    return (
        <LoginLayout>
            <div className="hidden md:flex md:1/3 h-full">
                <img src="/login-logo.svg" alt="Login image" className="m-auto w-2/4 lg:w-3/4" />
            </div>
            <div className="w-full md:w-2/3 flex flex-col h-full text-white">
                <div className="w-full flex flex-col gap-y-4 m-auto">
                    <form onSubmit={handleLogin} className="w-full lg:w-1/2 flex flex-col gap-y-4 mx-auto mb-10">
                        <h1 className="text-3xl font-bold my-4 m-auto">Login</h1>

                        <Input
                            label={"Email"}
                            type={"email"}
                            placeholder={"Insira seu email"}
                            name={"email"}
                            onChange={handleChange}
                        />

                        <Input
                            label={"Senha"}
                            type={"password"}
                            placeholder={"Insira sua senha"}
                            name={"senha"}
                            onChange={handleChange}
                        />

                        <Link to={"/recuperar-senha"} className="text-sm text-neutral-500 hover:text-neutral-200 transition-all">Esqueceu sua senha?</Link>

                        <div className="w-full mt-2 text-center">
                            <Button
                                type={"submit"}
                                text={"Entrar"}
                            />
                        </div>

                        <fieldset className="border-t border-gray-400 w-full mx-auto mt-4">
                            <legend className="mx-auto px-4 text-gray-500">Ou continue com</legend>
                        </fieldset>

                        <div className="w-full my-4 flex">
                            <Link to={googleLink} className=" mx-auto flex gap-x-4 px-4 py-2 bg-[#191f29] items-center rounded-md hover:bg-[#1d232f]">
                                <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" fill="currentColor" className="bi bi-google" viewBox="0 0 16 16">
                                    <path d="M15.545 6.558a9.4 9.4 0 0 1 .139 1.626c0 2.434-.87 4.492-2.384 5.885h.002C11.978 15.292 10.158 16 8 16A8 8 0 1 1 8 0a7.7 7.7 0 0 1 5.352 2.082l-2.284 2.284A4.35 4.35 0 0 0 8 3.166c-2.087 0-3.86 1.408-4.492 3.304a4.8 4.8 0 0 0 0 3.063h.003c.635 1.893 2.405 3.301 4.492 3.301 1.078 0 2.004-.276 2.722-.764h-.003a3.7 3.7 0 0 0 1.599-2.431H8v-3.08z" />
                                </svg>
                                <p>
                                    Continue com o Google
                                </p>
                            </Link>
                        </div>
                    </form>


                </div>
            </div>
        </LoginLayout>
    );
}