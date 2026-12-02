import {useState} from 'react';
import vagasList from '../data/vagas.js';
import VagasCard from './VagasCard.jsx';

    
    
    
    function Vagas() {
        const[modelos, setModelos] = useState([])
        const[areas, setAreas] = useState([])
        const[locais, setLocais] = useState([])

        const alternarFiltro = (nome, lista, setLista) => {
            if (lista.includes(nome)) {
                setLista(lista.filter((item) => item !== nome))
            } else {
                setLista([...lista, nome])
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
                    vagasList
                    .filter((vaga) => (modelos.length === 0 || modelos.includes(vaga.modelo)))
                    .filter((vaga) => (areas.length === 0 || areas.includes(vaga.area)))
                    .filter((vaga) => (locais.length === 0 || locais.includes(vaga.local)))
                    .map((vaga) => (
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
                    <button type="button"onClick={() =>{
                        setModelos([])
                         setAreas([])
                         setLocais([])
                         }} >limpar</button>
                </div>   
            


                <div className="conteudo__filter">
                    <p>Tipo de vaga</p>

                    <label>
                        <input type="checkbox"
                         checked={modelos.includes('Efetivo')}
                         onChange={() => alternarFiltro('Efetivo', modelos, setModelos)}
                         /> Efetivo
                    </label>
                    <label>
                        <input type="checkbox"
                         checked={modelos.includes('PJ')}
                         onChange={() => alternarFiltro('PJ', modelos, setModelos)}/> PJ
                    </label>
                    <label>
                        <input type="checkbox"
                         checked={modelos.includes('Estágio')}
                         onChange={() => alternarFiltro('Estágio', modelos, setModelos)} /> Estágio
                    </label>
                    <label>
                        <input type="checkbox"
                         checked={modelos.includes('Meio-período')}
                         onChange={() => alternarFiltro('Meio-período', modelos, setModelos)} /> Meio período
                    </label>

                </div>

                <div className="conteudo__filter">
                    <p>Área</p>

                    <label >
                        <input type="checkbox"
                        checked={areas.includes('Enfermeiro')}
                        onChange={() => alternarFiltro('Enfermeiro', areas, setAreas)}/> Enfermeiro
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={areas.includes('Medicina')}
                        onChange={()=> alternarFiltro('Medicina', areas, setAreas)}/> Medicina
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={areas.includes('Psicologia')}
                        onChange={() => alternarFiltro('Psicologia', areas, setAreas)}/> Psicologia
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={areas.includes('Técnico em Enfermagem')}
                        onChange={() => alternarFiltro('Técnico em Enfermagem', areas, setAreas)}/> Técnico em enfermagem
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={areas.includes('Fisioterapia')}
                        onChange={()=> alternarFiltro('Fisioterapia', areas, setAreas)}/> Fisioterapia
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={areas.includes('Nutrição')}
                        onChange={() => alternarFiltro('Nutrição', areas, setAreas)}/> Nutricão
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={areas.includes('Biomedicina')}
                        onChange={() => alternarFiltro('Biomedicina', areas, setAreas)}/> Biomedicina
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={areas.includes('Farmácia')}
                        onChange={() => alternarFiltro('Farmácia', areas, setAreas)}/> Farmácia
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={areas.includes('Fonodiologia')}
                        onChange={() => alternarFiltro('Fonodiologia', areas, setAreas)}/> Fonodiologia
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={areas.includes('Odontologia')}
                        onChange={() => alternarFiltro('Odontologia', areas, setAreas)}/> Odontologia
                    </label>
                </div>


                <div className="conteudo__filter">
                    <p>Localização</p>

                    <label>
                        <input type="checkbox"
                        checked={locais.includes('São Paulo')}
                        onChange={() => alternarFiltro('São Paulo', locais, setLocais)}/> São Paulo
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={locais.includes('Santa Catarina')}
                        onChange={() => alternarFiltro('Santa Catarina', locais, setLocais)}/> Santa Catarina
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={locais.includes('Rio Grande do Sul')}
                        onChange={() => alternarFiltro('Rio Grande do Sul', locais, setLocais)}/> Rio Grande do Sul
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={locais.includes('Paraná')}
                        onChange={() => alternarFiltro('Paraná', locais, setLocais)}/> Paraná
                    </label>
                    <label>
                        <input type="checkbox"
                        checked={locais.includes('Rio de Janeiro')}
                        onChange={() => alternarFiltro('Rio de Janeiro', locais, setLocais)}/> Rio de Janeiro
                    </label>
                </div>
            </aside>
            </div>
        </>
    )
    }
export default Vagas;