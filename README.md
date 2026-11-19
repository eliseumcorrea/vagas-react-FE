# OpenBoard
Grupo: Ramon Lisboa e Eliseu

## Melhorias de design
- **Layout com Flexbox e Centralização:** Criação de um container com altura total da tela (`100vh`) e centralização perfeita do formulário tanto na horizontal quanto na vertical.
- **Card de Login Moderno:** Estilização do formulário com fundo branco, cantos arredondados (`border-radius`) e sombra suave esfumaçada (`box-shadow`) para sensação de elevação.
- **Empilhamento e Espaçamento dos Campos:** Organização dos inputs em coluna vertical (`flex-direction: column`) com espaçamentos bem definidos para uma leitura limpa.
- **Identidade Visual e Ilustração:** Inclusão da logo da aplicação dentro do formulário e adição de uma ilustração lateral com efeito `mix-blend-mode: multiply` para mesclar o fundo perfeitamente com a cor da página.
- **Correção de Camadas (Layers):** Ajuste de sobreposição com `pointer-events: none` na arte lateral, garantindo clique e foco total em toda a extensão dos inputs.
- **Estilização e Feedback do Botão:** Botão centralizado na coluna (`align-self: center`), texto em caixa alta (`uppercase`), cores alinhadas à paleta da marca e cursor interativo (`cursor: pointer`).
- **Responsividade Mobile:** Uso de Media Query (`@media (max-width: 768px)`) para ocultar a ilustração lateral em telas menores, mantendo o formulário focado e centralizado em dispositivos móveis.
- **Feedback Visual de Erro:** Estilização dedicada para a mensagem de erro com cor de alerta, tipografia proporcional e bom espaçamento.
## Melhorias de funcionalidade
- **Gerenciamento de Estados Controlados:** Uso do hook `useState` para capturar e gerenciar em tempo real os valores de `email`, `password` e `error`.
- **Prevenção do Comportamento Padrão:** Uso de `e.preventDefault()` para interceptar o recarregamento indesejado da página no envio do formulário.
- **Validação de Campos Obrigatórios:** Checagem preventiva com interrupção do envio (`return`) caso o usuário tente submeter o formulário com campos em branco.
- **Autenticação Simulada (Mock Login):** Verificação lógica com operador `&&` para validar se as credenciais fornecidas conferem com os dados de acesso permitidos.
- **Renderização Condicional:** Exibição dinâmica da mensagem de alerta na interface apenas quando houver um erro ativo (`{error && <p>...}`), sumindo quando a validação passa.
- **Navegação Protegida com React Router:** Redirecionamento para a rota `/home` via `useNavigate` disparado exclusivamente após o sucesso de todas as validações.
