import { useState } from 'react';
import { Link, useParams } from 'react-router';
import vagaList from '../data/vagas.js';
import Footer from '../components/Footer';
import Header from '../components/Header';

function VagaDetalhe() {
    const { id } = useParams();
    const [candidatado, setCandidatado] = useState(false);

    const vagasSalvas = JSON.parse(localStorage.getItem('vagas')) || [];
    const todasAsVagas = [...vagasSalvas, ...vagaList];

    const vagasLoop = todasAsVagas.filter((item) => item.id === Number(id));

    if (vagasLoop.length === 0) {
        return (
            <div>
                <Header />
                <div className="detalhes-container">
                    <div className="detalhes-card">
                        <p className="mensagem-erro">Vaga com o ID {id} não encontrada.</p>
                        <div className="detalhes-actions">
                            <Link to="/home" className="vagas__link">Voltar para vagas</Link>
                        </div>
                    </div>
                </div>
                <Footer />
            </div>
        );
    }

    const vagaSelecionada = vagasLoop[0];

    return (
        <div>
            <Header />
            <div className="detalhes-container">
                <div className="detalhes-card">
                    <div className="detalhes-header">
                        <div className="card__avatar">
                            {vagaSelecionada.empresa[0]}
                        </div>
                        <div>
                            <p className="detalhes-empresa">{vagaSelecionada.empresa}</p>
                            <h1 className="detalhes-cargo">{vagaSelecionada.cargo}</h1>
                        </div>
                    </div>

                    <div className="detalhes-badges">
                        <span className="card__badge">{vagaSelecionada.salario}</span>
                        <span className="card__badge">{vagaSelecionada.modelo}</span>
                        <span className="card__badge">{vagaSelecionada.area}</span>
                        {vagaSelecionada.local && (
                            <span className="card__badge">{vagaSelecionada.local}</span>
                        )}
                        <span className="card__badge">{vagaSelecionada.publicada}</span>
                    </div>

                    <div className="detalhes-descricao">
                        <h3>Descrição da vaga</h3>
                        <p>{vagaSelecionada.descricao || 'Sem descrição informada.'}</p>
                    </div>

                    {candidatado && (
                        <p className="mensagem-sucesso">Candidatura enviada com sucesso!</p>
                    )}

                    <div className="detalhes-actions">
                        <Link to="/home" className="btn-voltar">Voltar para vagas</Link>
                        <button
                            type="button"
                            className="btn"
                            onClick={() => setCandidatado(true)}
                        >
                            Candidatar-se
                        </button>
                    </div>
                </div>
            </div>
            <Footer />
        </div>
    );
}

export default VagaDetalhe;
