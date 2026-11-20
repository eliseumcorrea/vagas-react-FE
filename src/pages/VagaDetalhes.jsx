import {useParams} from 'react-router'
import vagaList from '../data/vagas.js'
import Footer from '../components/Footer'
import Header from '../components/Header'


function VagaDetalhe() {
    const {id} = useParams();

    const vagasLoop = vagaList.filter(item => {
        console.log(item.id, Number(id));
        return item.id === Number(id);
    });

    if (vagasLoop.length === 0) {
        return (
            <div>
                <h1>Vaga com o ID {id} não encontrada</h1>
            </div>
        )
    }

    const vagaSelecionada = vagasLoop[0];

    return (
        <div>
            <Header>
            </Header>
            <div>
                <h1>Detalhes da Vaga {id}</h1>
                <h3>{vagaSelecionada.cargo}</h3>
                <h4>{vagaSelecionada.empresa}</h4>
                <p> {vagaSelecionada.modelo}</p>
                <p> R$ {vagaSelecionada.salario}</p>
                {vagaSelecionada.area}
            </div>
            <Footer />
        </div>

    )
}
export default VagaDetalhe;