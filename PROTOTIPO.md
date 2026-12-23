# Protótipo — Projeto 2

Autor: Raul Xavier Ferreira

## O produto
Um sistema web de gestão para academia que permite cadastrar, buscar, editar e remover alunos (e, na sequência, gerenciar suas matrículas) com foco em usabilidade e acessibilidade.

## Telas do fluxo principal
1. Listagem e busca de alunos em tempo real (com estados de lista vazia e feedback visual).
2. Cadastro e edição de aluno em formulário controlado com validação e dicas de preenchimento.
3. Remoção de aluno com confirmação, aviso de status acessível e retorno de foco lógico.

## Os três problemas do Projeto 1 que este projeto resolve
| # | Problema (do REL_HEURISTICA.md) | Heurística | Gravidade | Como resolvo |
|---|---|---|---|---|
| 1 | Mensagens de erro técnicas expostas e falta de feedback claro ao usuário | Visibilidade do status do sistema / Ajuda a reconhecer e recuperar de erros | Alta | Componente `Aviso` com `role="status"` e `aria-live="polite"` exibindo mensagens claras em português. |
| 2 | Ausência de busca/filtro na listagem de alunos | Flexibilidade e eficiência de uso | Média | Componente `BuscaAluno` filtrando a lista em tempo real por nome ou CPF. |
| 3 | Falta de rótulos acessíveis, dica de formato no CPF e perda de foco ao excluir | Prevenção de erros / Acessibilidade | Alta | `<label>` associados, `aria-describedby` no CPF e retorno automático do foco após exclusão. |

## Wireframe e componentes
![Wireframe no papel](docs/s7/wireframe.jpg)

- **Componentes:** `App`, `Header`, `Aviso`, `FormAluno`, `BuscaAluno` e `ListaAlunos`.
- **Estado e onde ele mora:**
  - `App`: `alunos` (lista de alunos), `busca` (termo de filtro), `editandoId` (aluno em edição) e `aviso` (mensagem de feedback).
  - `FormAluno`: `nome`, `cpf` e `email` (inputs controlados do formulário).

## Link do Figma
(https://www.figma.com/proto/07X5GKXjRybx6XlfYgK0Nu/Untitled?node-id=5-2&t=EDUVtk4SXcAtFbhL-1&scaling=min-zoom&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=5%3A608)