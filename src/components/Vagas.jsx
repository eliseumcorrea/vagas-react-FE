import vagasList from '../data/vagas.js';
import VagasCard from './VagasCard.jsx';
import {useState} from 'react';

    
    
    
    function Vagas() {
        const[filtros, setFiltros] = useState([])

        const alternarFiltro = (nome) => {
            if (filtros.includes(nome)) {
                setFiltros(filtros.filter((item) => item !== nome))
            } else {
                setFiltros([...filtros, nome])
            }
            
        }
        
    return (
        <>
            <main className="main__home">
                <div className="conteudo__header">
                    <h2>Últimas vagas</h2>
                    <span>7 vagas - atualizado agora</span>
                </div>

                {
                    vagasList.map((vaga) => (
                        <VagasCard
                            id={vaga.id}
                            key={vaga.id}
                            empresa={vaga.empresa}
                            cargo={vaga.cargo}
                            salario={vaga.salario}
                            modelo={vaga.modelo}
                            publicada={vaga.publicada}
                            area={vaga.area}
                        />
                    ))
                }

               
            </main>
            <div className="conteudo__sidebar">
                <div className="conteudo__header">
                    <h3>Filtros</h3>
                    <button 
                        type="button" 
                        className="btn-limpar"
                        onClick={() => setFiltros([])}
                    >
                        limpar
                    </button>
                </div>

                <aside>
                    <div className="conteudo__filter">
                        <p>Tipo de vaga</p>

                        <label>
                            <input type="checkbox"/> Efetivo
                        </label>
                        <label>
                            <input type="checkbox"/> Estágio
                        </label>
                        <label>
                            <input type="checkbox"/> Meio período
                        </label>

                    </div>
                    <div className="conteudo__filter">
                        <p>Área</p>

                        <label >
                            <input type="checkbox"/> Engenharia
                        </label>
                        <label>
                            <input type="checkbox" /> Design
                        </label>
                        <label>
                            <input type="checkbox"/> Gestão
                        </label>
                        <label>
                            <input type="checkbox"/> Saúde
                        </label>
                        <label>
                            <input type="checkbox"/> Jornalismo
                        </label>
                    </div>
                    <div className="conteudo__filter">
                        <p>Localização</p>

                        <label>
                            <input type="checkbox" /> São Paulo
                        </label>
                        <label>
                            <input type="checkbox" /> Santa Catarina
                        </label>
                        <label>
                            <input type="checkbox"/> Rio Grande do Sul
                        </label>
                        <label>
                            <input type="checkbox"/> Paraná
                        </label>
                        <label>
                            <input type="checkbox"/> Rio de Janeiro
                        </label>
                    </div>
                </aside>
        </div>
        </>
    )
    }
export default Vagas;