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

    const handleData = (event)=> {
        const {name, value} = event.target;

        setData((prev)=>({
            ...prev,
            [name]: value
        }));
    }

    async function handleSubmit(event) {
        event.preventDefault();
        try {
            await authRegister(data);
        }catch(erro) {

            console.log(erro);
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

                <button type="submit">
                    Cadastrar
                </button>
            </form>

        </div>
    )



}
export default RegisterForm;