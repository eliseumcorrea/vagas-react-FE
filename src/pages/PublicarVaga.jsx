import { useState } from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';

function PublicarVaga() {
    const [empresa, setEmpresa] = useState('');
    const [cargo, setCargo] = useState('');
    const [salario, setSalario] = useState('');
    const [modelo, setModelo] = useState('');
    const [area, setArea] = useState('');
    const [local, setLocal] = useState('');
    const [descricao, setDescricao] = useState('');
    const [erro, setErro] = useState('');
    const [sucesso, setSucesso] = useState('');

    function salvar() {
        const vagasSalvas = JSON.parse(localStorage.getItem('vagas')) || [];

        const novaVaga = {
            id: Date.now(),
            empresa,
            cargo,
            salario: `R$ ${salario}`,
            modelo,
            area,
            local,
            descricao,
            publicada: 'agora',
        };

        localStorage.setItem('vagas', JSON.stringify([novaVaga, ...vagasSalvas]));
    }

    const handleSubmit = (e) => {
        e.preventDefault();
        setErro('');
        setSucesso('');

        if (
            !empresa.trim() ||
            !cargo.trim() ||
            !salario.trim() ||
            !modelo.trim() ||
            !area.trim() ||
            !local.trim() ||
            !descricao.trim()
        ) {
            setErro('Preencha todos os campos.');
            return;
        }

        salvar();
        setSucesso('Vaga publicada com sucesso!');
        setEmpresa('');
        setCargo('');
        setSalario('');
        setModelo('');
        setArea('');
        setLocal('');
        setDescricao('');
    };

    return (
        <div>
            <Header />
            <div className="publicar-container">
                <form className="publicar-form" onSubmit={handleSubmit}>
                    <h2>Publicar Vaga</h2>

                    <label htmlFor="empresa">Empresa</label>
                    <input
                        id="empresa"
                        className="form__input"
                        type="text"
                        placeholder="Ex: Hospital Santa Clara"
                        value={empresa}
                        onChange={(e) => setEmpresa(e.target.value)}
                    />

                    <label htmlFor="cargo">Cargo</label>
                    <input
                        id="cargo"
                        className="form__input"
                        type="text"
                        placeholder="Ex: Enfermeiro(a) de UTI"
                        value={cargo}
                        onChange={(e) => setCargo(e.target.value)}
                    />

                    <label htmlFor="salario">Salário</label>
                    <input
                        id="salario"
                        className="form__input"
                        type="number"
                        min="0"
                        placeholder="Ex: R$ 5.200,00"
                        value={salario}
                        onChange={(e) => setSalario(e.target.value)}
                    />

                    <label htmlFor="modelo">Modelo</label>
                    <select
                        id="modelo"
                        className="form__input"
                        value={modelo}
                        onChange={(e) => setModelo(e.target.value)}
                    >
                        <option value="">Selecione o modelo</option>
                        <option value="Efetivo">Efetivo</option>
                        <option value="PJ">PJ</option>
                        <option value="CLT">CLT</option>
                        <option value="Meio período">Meio período</option>
                    </select>

                    <label htmlFor="area">Área</label>
                    <select
                        id="area"
                        className="form__input"
                        value={area}
                        onChange={(e) => setArea(e.target.value)}
                    >
                        <option value="">Selecione a área</option>
                        <option value="Enfermeiro(a)">Enfermeiro(a)</option>
                        <option value="Enfermagem">Enfermagem</option>
                        <option value="Medicina">Medicina</option>
                        <option value="Psicologia">Psicologia</option>
                        <option value="Fisioterapia">Fisioterapia</option>
                        <option value="Nutrição">Nutrição</option>
                        <option value="Biomedicina">Biomedicina</option>
                        <option value="Farmácia">Farmácia</option>
                        <option value="Fonoaudiologia">Fonoaudiologia</option>
                        <option value="Odontologia">Odontologia</option>
                    </select>

                    <label htmlFor="local">Localização</label>
                    <select
                        id="local"
                        className="form__input"
                        value={local}
                        onChange={(e) => setLocal(e.target.value)}
                    >
                        <option value="">Selecione o estado</option>
                        <option value="São Paulo">São Paulo</option>
                        <option value="Santa Catarina">Santa Catarina</option>
                        <option value="Rio Grande do Sul">Rio Grande do Sul</option>
                        <option value="Paraná">Paraná</option>
                        <option value="Rio de Janeiro">Rio de Janeiro</option>
                    </select>

                    <label htmlFor="descricao">Descrição da vaga</label>
                    <textarea
                        id="descricao"
                        className="form__input publicar-textarea"
                        rows="4"
                        placeholder="Descreva as atividades, requisitos e benefícios da vaga"
                        value={descricao}
                        onChange={(e) => setDescricao(e.target.value)}
                    />

                    {erro && <p className="mensagem-erro">{erro}</p>}
                    {sucesso && <p className="mensagem-sucesso">{sucesso}</p>}

                    <button type="submit" className="btn">Salvar</button>
                </form>
            </div>
            <Footer />
        </div>
    );
}

export default PublicarVaga;
