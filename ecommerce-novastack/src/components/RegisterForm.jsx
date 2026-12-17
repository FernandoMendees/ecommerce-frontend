import { useState } from "react";
import Input from "./Input.jsx";
import { authRegister } from "../services/authServices.js";

const RegisterForm = ()=> {
    const [data, setData] = useState({
        name: '',
        email: '',
        phone: '',
        password: ''        
    });

    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loanding, setLoading] = useState(false);

    const handlePassword = (event)=> {
        setPassword(event.target.value);
        setError("")
    }

    const handleData = (event)=> {
        const {name, value} = event.target;

        setData((prev)=>({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        setError("");

        if (loanding) return;

        if(password != data.password){
            setError("As senhas não coincidem.");
            return;
        }

        setLoading(true);

        event.preventDefault();

        try {
            await authRegister(data);
        } catch(erro) {
            setError(`Erro ao fazer o cadastro. [${erro}]`);
        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="div-form">
            <form className="form-register" id="formRegister" onSubmit={handleSubmit}>
                <h2>
                    Crie sua conta!
                </h2>
                <Input label="Nome" name="name" id="name" type="text" value={data.name} onChange={handleData} minLength={0}/> 
                <Input label="E-mail" name="email" id="email" type="email" value={data.email} onChange={handleData} minLength={0}/> 
                <Input label="Telefone" name="phone" id="phone" type="tel" value={data.phone} onChange={handleData} maxLength={11} pattern="[0-9]{10,11}"/>
                <Input label="Senha" name="password" id="password" type="password" value={data.password} onChange={handleData} minLength={8}/>
                <Input label="Confirmar Senha" name="confirmPassword" id="confirmPassword" type="password" value={password} onChange={handlePassword} minLength={8}/>

                {error && (<div className="error-message"><p>{error}</p></div>)}

                <button type="submit" disabled={loanding}>
                    Cadastrar
                </button>
            </form>

            <span>Já tem conta? <a href="#">Faça login</a></span>
        </div>
    )
}
export default RegisterForm;