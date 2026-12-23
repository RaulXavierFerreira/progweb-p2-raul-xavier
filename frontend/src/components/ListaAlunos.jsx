import { ItemAluno } from './ItemAluno';

export function ListaAlunos({ alunos, termoBusca, onEditar, onRemover }) {
  if (alunos.length === 0) {
    return (
      <p className="text-muted text-center py-4 mb-0">
        {termoBusca
          ? `Nenhum aluno encontrado para "${termoBusca}".`
          : 'Nenhum aluno cadastrado ainda. Use o formulário ao lado para começar.'}
      </p>
    );
  }

  return (
    <div className="table-responsive">
      <table className="table table-hover align-middle mb-0">
        <thead>
          <tr>
            <th scope="col">#</th>
            <th scope="col">Nome</th>
            <th scope="col">CPF</th>
            <th scope="col">E-mail</th>
            <th scope="col" className="text-end">Ações</th>
          </tr>
        </thead>
        <tbody>
          {alunos.map((aluno) => (
            <ItemAluno
              key={aluno.id}
              aluno={aluno}
              onEditar={onEditar}
              onRemover={onRemover}
            />
          ))}
        </tbody>
      </table>
    </div>
  );
}