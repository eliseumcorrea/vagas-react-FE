import {Link} from 'react-router'

function page404() {
    return (
        <div>
            <h1>404</h1>
            <p>Página não encontrada</p>
            <Link to="/">Voltar para a página inicial</Link>
        </div>
    )
}

export default page404;