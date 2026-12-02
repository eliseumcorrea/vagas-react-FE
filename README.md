# MedConnect
Grupo: Ramon Lisboa e Eliseu

## Melhorias de design

### Login
- **Formulário centralizado na tela:** O container da página ocupa 100% da altura da tela e usa Flexbox para colocar o card exatamente no meio.
- **Card de login:** Formulário com fundo branco, bordas arredondadas e sombra para dar sensação de profundidade.
- **Campos empilhados:** Inputs organizados em coluna com espaçamento entre eles.
- **Logo e ilustração lateral:** Logo adicionada dentro do card e ilustração posicionada na lateral da tela, com fundo transparente.
- **Correção de cliques:** A ilustração estava bloqueando os inputs. Corrigido com `pointer-events: none` na imagem e `z-index` no formulário.
- **Botão estilizado:** Botão centralizado, letras maiúsculas, cor da paleta do projeto e cursor de mão ao passar o mouse.
- **Mobile:** Em telas pequenas a ilustração some automaticamente para não atrapalhar o formulário.
- **Mensagem de erro:** Estilo de alerta com cor e tamanho adequados para avisar o usuário.

### Header
- **Logo no header:** Logo importada direto no `Header.jsx` e redimensionada para caber na barra de navegação.
- **Logo e nome juntos:** Logo e "MedConnect" agrupados em uma div com Flexbox para ficarem lado a lado na esquerda.
- **Espaço entre botões:** Botões "Entrar" e "Publicar Vaga" com espaçamento usando `gap`.

### Footer
- **Texto centralizado:** Texto do rodapé centralizado com `justify-content: center`.

### Cards de Vaga
- **Espaço entre etiquetas:** Adicionado `margin-right` entre as badges de cada card para não ficarem grudadas.
- **Link "candidatar-se" como botão:** O link virou um botão visualmente, com cor de fundo, padding e sem sublinhado.

### Detalhes da Vaga e Publicar Vaga
- **Página de Detalhes (`/vaga/:id`):** Layout em card centralizado com avatar da empresa, badges de informações, bloco destacado para a descrição da vaga, botão "Voltar para vagas" e botão "Candidatar-se" estilizado.
- **Página Publicar Vaga (`/publicar-vaga`):** Formulário estilizado seguindo a paleta e os componentes do sistema, com campos organizados em coluna e mensagens visuais de erro e sucesso.

## Melhorias de funcionalidade
- **Gerenciamento de Estados Controlados:** Uso do hook `useState` para capturar e gerenciar em tempo real os valores de `email`, `password` e `error`.
- **Prevenção do Comportamento Padrão:** Uso de `e.preventDefault()` para interceptar o recarregamento indesejado da página no envio do formulário.
- **Validação de Campos Obrigatórios:** Checagem preventiva com interrupção do envio (`return`) caso o usuário tente submeter o formulário com campos em branco.
- **Renderização Condicional:** Exibição dinâmica da mensagem de alerta na interface apenas quando houver um erro ativo (`{error && <p>...}`), sumindo quando a validação passa.
- **Navegação Protegida com React Router:** Redirecionamento para a rota `/home` via `useNavigate` disparado exclusivamente após o sucesso de todas as validações.

### Login
- **Campos obrigatórios:** Se o usuário clicar em "Acessar" sem preencher, aparece um aviso e o envio é bloqueado.
- **Validação de credenciais:** Usa `||` para checar se o e-mail ou a senha estão errados e exibe a mensagem de erro.
- **Mensagem de erro dinâmica:** A mensagem só aparece quando há erro e some quando o usuário corrige.
- **Redirecionamento:** Após login válido, o usuário é levado para `/home` usando `useNavigate`.

### Header
- **Logo automática em todas as páginas:** Como a logo está no componente `Header`, qualquer página que usar `<Header />` já vai exibir a logo sem precisar importar nada.

### Cards de Vaga
- **Campo `area` corrigido:** A prop `area` não estava sendo passada para o card, causando um badge vazio. Corrigido no `Vagas.jsx`.

### Dados
<<<<<<< HEAD
- **15 vagas da área da saúde:** O arquivo `vagas.js` foi refeito com vagas reais de Enfermagem, Fisioterapia, Medicina, Farmácia, Nutrição, Psicologia, Biomedicina, Fonoaudiologia e Odontologia, incluindo os campos `local` e `descricao`.

### Filtros e Listagem (`Vagas.jsx` e `Depoimentos.jsx`)
- **Contador dinâmico:** O contador `"X vagas"` acompanha em tempo real a quantidade de vagas após a aplicação dos filtros.
- **Empty State:** Exibe a mensagem `"Nenhuma vaga encontrada"` quando nenhuma vaga corresponde aos filtros selecionados.
- **Depoimentos dinâmicos:** Os depoimentos passaram a ser renderizados com `.map()` e `key={item.id}` a partir de um array de objetos.

### Publicar Vaga e Detalhes (`PublicarVaga.jsx` e `VagaDetalhes.jsx`)
- **Validação completa:** Todos os campos do formulário (incluindo `local` e `descricao`) são validados antes do envio, com campo numérico (`min="0"`) para salário.
- **Persistência no navegador (`localStorage`):** A função `salvar()` salva as novas vagas no `localStorage`, permitindo que elas apareçam na Home, nos filtros e na página de detalhes mesmo após recarregar a página.
- **Confirmação de candidatura:** O botão "Candidatar-se" na página de detalhes exibe uma mensagem de confirmação na tela.
=======
- **15 vagas da área da saúde:** O arquivo `vagas.js` foi refeito com vagas reais de Enfermagem, Fisioterapia, Medicina, Farmácia, Nutrição, Psicologia, Biomedicina, Fonoaudiologia e Odontologia.

### Filtro
- **Montagem do filtro Funcional:** O filtro que antes recarregava a página agora armazena o objeto ao qual é clicado em uma lista useState com tempo real, onde, caso ela esteja presente na lista(foi clicada na opção) será mostrada com exclusividade e, caso a lista esteja vazia, todas estarão a mostra(sem filtro).
>>>>>>> 2583d926e3df6ea6ce8db9b82687822eaf15728b
