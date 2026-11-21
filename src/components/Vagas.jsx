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
            <main>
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
            <aside>
                
        <div className="conteudo__header">
                    <h3>Filtros</h3>
                    <button type="button"onClick={() => setFiltros([])} >limpar</button>
                </div>   
            


                <div className="conteudo__filter">
                    <p>Tipo de vaga</p>

                    <label>
                        <input type="checkbox"
                         checked={filtros.includes('Efetivo')}
                         onChange={() => alternarFiltro('Efetivo')}
                         /> Efetivo
                    </label>
                    <label>
                        <input type="checkbox"
                         checked={filtros.includes('PJ')}
                         onChange={() => alternarFiltro('PJ')}/> PJ
                    </label>
                    <label>
                        <input type="checkbox"
                         checked={filtros.includes('Estágio')}
                         onChange={() => alternarFiltro('Estágio')} /> Estágio
                    </label>
                    <label>
                        <input type="checkbox"
                         checked={filtros.includes('Meio-período')}
                         onChange={() => alternarFiltro('Meio-período')} /> Meio período
                    </label>

                </div>

                <div className="conteudo__filter">
                    <p>Área</p>

                    <label >
                        <input type="checkbox"
                        checked={filtros.includes('Enfermeiro')}
                        onChange={() => alternarFiltro('Enfermeiro')}/> Enfermeiro
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Medicina')}
                        onChange={()=> alternarFiltro('Medicina')} /> Medicina
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Psicologia')}
                        onChange={() => alternarFiltro('Psicologia')}/> Psicologia
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Técnico em Enfermagem')}
                        onChange={() => alternarFiltro('Técnico em Enfermagem')}/> Técnico em enfermagem
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Fisioterapia')}
                        onChange={()=> alternarFiltro('Fisioterapia')}/> Fisioterapia
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Nutrição')}
                        onChange={() => alternarFiltro('Nutrição')}/> Nutricão
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Biomedicina')}
                        onChange={() => alternarFiltro('Biomedicina')}/> Biomedicina
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Farmácia')}
                        onChange={() => alternarFiltro('Farmácia')}/> Farmácia
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Fonodiologia')}
                        onChange={() => alternarFiltro('Fonodiologia')}/> Fonodiologia
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Odontologia')}
                        onChange={() => alternarFiltro('Odontologia')}/> Odontologia
                    </label>
                </div>


                <div className="conteudo__filter">
                    <p>Localização</p>

                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('São Paulo')}
                        onChange={() => alternarFiltro('São Paulo')}/> São Paulo
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Santa Catarina')}
                        onChange={() => alternarFiltro('Santa Catarina')}/> Santa Catarina
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Rio Grande do Sul')}
                        onChange={() => alternarFiltro('Rio Grande do Sul')}/> Rio Grande do Sul
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Paraná')}
                        onChange={() => alternarFiltro('Paraná')}/> Paraná
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={filtros.includes('Rio de Janeiro')}
                        onChange={() => alternarFiltro('Rio de Janeiro')}/> Rio de Janeiro
                    </label>
                </div>
            </aside>
            </div>
        </>
    )
    }
export default Vagas;