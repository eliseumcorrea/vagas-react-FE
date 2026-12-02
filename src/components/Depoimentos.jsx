const depoimentosList = [
    {
        id: 1,
        texto: "Encontrei minha vaga atual em UTI Adulto em menos de uma semana. Aplicação em dois cliques!",
        autor: "Mariana Costa",
        cargo: "Enfermeira - Hospital Santa Clara",
    },
    {
        id: 2,
        texto: "Plataforma direta e sem burocracia. Consegui filtrar exatamente pela minha especialidade e região.",
        autor: "Rafael Mendes",
        cargo: "Fisioterapeuta - Clínica FisioCare",
    },
    {
        id: 3,
        texto: "Publicamos nossa vaga de cardiologia e recebemos candidatos qualificados no mesmo dia.",
        autor: "Dra. Camila Rocha",
        cargo: "Diretora Clínica - Hospital Samaritano",
    },
];

function Depoimentos() {
    return (
        <div className="depoimentos">
            {depoimentosList.map((item) => (
                <div key={item.id}>
                    <p>{item.texto}</p>
                    <span>{item.autor}</span>
                    <span>{item.cargo}</span>
                </div>
            ))}
        </div>
    );
}

export default Depoimentos;
