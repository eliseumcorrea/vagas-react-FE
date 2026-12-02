import {Link} from 'react-router'

function VagasCard({
    id,
    empresa,
    cargo,
    salario,
    modelo,
    area,
    local,
    publicada,
}) {
    return (
        <div className="card">
            <div className="card__avatar">
                {empresa[0]}
            </div>
            <div className="card__text">
                <p>{empresa}</p>
                <h3 className="card__title">{cargo}</h3>
                <span className="card__badge">{salario}</span>
                <span className="card__badge">{modelo}</span>
                <span className="card__badge">{publicada}</span>
                <span className="card__badge">{area}</span>
                <span className="card__badge">{local}</span>
            </div>
            <div className="card__actions">
                <Link to={`/vaga/${id}`} className="vagas__link">
                    candidatar-se
                </Link>
            </div>
        </div>
    )


}
export default VagasCard;