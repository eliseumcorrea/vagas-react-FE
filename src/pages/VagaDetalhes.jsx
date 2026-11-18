import {useParams} from 'react-router'
import vagaList from '../data/vagas.js'

function VagaDatelhe() {
    const {id} = useParams();

    const vagasLoop = vagaList.filter(item => {
        console.log(item.id, Number(id));
        return item.id === Number(id);
    });

    if (vagasLoop.lenght === 0) {
        return (
            <div>
                <h1>Vaga com o ID {id} não encontrada</h1>
            </div>
        )
    }

    const vagaSelecionada = vagasLoop[0];

    return (
        <div>
            <h1>Detalhes da Vaga {id}</h1>
            <h3>{vagaSelecionada.cargo}</h3>
            <h4>{vagaSelecionada.empresa}</h4>
            <p> {vagaSelecionada.modelo}</p>
            <p> R$ {vagaSelecionada.salario}</p>
             {vagaSelecionada.area}
        </div>

    )
}
export default VagaDatelhe;