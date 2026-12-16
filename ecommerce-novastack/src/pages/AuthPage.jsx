import RegisterForm from "../components/RegisterForm.jsx";
import novaLogo from "../assets/logo/nova_logo_novastack.png";

const AuthPage = ()=> {
    return(
        <div className="hero">
            <div className="hero-display">
                <img src={novaLogo} alt="Logo NovaStack" />
            </div>
            
            <div className="forms">
                <h1 className="title-page">NovaStack Ecommerce</h1>
                <RegisterForm/>
            </div>

        </div>
    )
}

export default AuthPage