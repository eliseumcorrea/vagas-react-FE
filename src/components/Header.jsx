import logoS from '../assets/logoS.png'

function Header() {
    return(
    <header className="header">
    <div className="header-brand">
        <img src={logoS} alt="Logo da empresa" className="logo" />
        <h1>MedConnect</h1>
    </div>

    <div className="header-buttons">
        <button className="btnEntrar">Entrar</button>
        <button className="btn">Publicar Vaga - $299</button>
    </div>
</header>
    )
}

export default Header;