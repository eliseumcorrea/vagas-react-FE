import { useNavigate } from 'react-router'
import logoS from '../assets/logoS.png'

function Header() {
    const navigate = useNavigate();
    return(
    <header className="header">
    <div className="header-brand" onClick={() => navigate('/home')} style={{ cursor: 'pointer' }}>
        <img src={logoS} alt="Logo da empresa" className="logo" />
        <h1>MedConnect</h1>
    </div>

    <div className="header-buttons">
        <button className="btnEntrar">Entrar</button>
        <button className="btn" onClick={() => navigate('/publicar-vaga')}>Publicar</button>
    </div>
</header>
    )
}

export default Header;