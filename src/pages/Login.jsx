import {useState} from 'react';
import { useNavigate } from 'react-router';
import logo from '../assets/logo.png';
import auxiliar from '../assets/auxiliar.png';

function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const[error, setError] = useState('');
    return (
        <div className="login-container">
            <div className="login-auxiliar">
                <img src={auxiliar} alt="Auxiliar" className="login-auxiliar-image" />
            </div>
            <form className="login-form" onSubmit={(e) =>{
                e.preventDefault();
                console.log(email, password);
                if(email === '' || password === ''){
                    setError('Preencha todos os campos');
                    return;
                    
                }
                if (email === 'ramon@gmail.com' && password === '123') {
                    navigate('/home');
                    } else {
                        setError('E-mail ou senha incorretos');
                    }
            }}>
                <img src={logo} alt="Logo" className="login-logo"  />
                <label htmlFor="email"></label>
                <input className="input-login" 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email"
                    placeholder="Email"
                />
                <label htmlFor="Password"></label>
                <input className="input-login"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    type="password"
                    placeholder="Senha"
                />
                {error && <p className="mensagem-erro">{error}</p>}
                <button className="button-login" type="submit">Acessar</button>
            </form>
        </div>
    )

}

export default Login