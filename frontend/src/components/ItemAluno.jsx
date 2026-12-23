export function ItemAluno({ aluno, onEditar, onRemover }) {
  return (
    <tr>
      <td>{aluno.id}</td>
      <td>{aluno.nome}</td>
      <td>{aluno.cpf}</td>
      <td>{aluno.email || '—'}</td>
      <td className="text-end">
        <div className="btn-group btn-group-sm" role="group" aria-label={`Ações para ${aluno.nome}`}>
          <button
            type="button"
            className="btn btn-outline-primary"
            onClick={() => onEditar(aluno)}
          >
            Editar
          </button>
          <button
            type="button"
            className="btn btn-outline-danger"
            onClick={() => onRemover(aluno.id)}
          >
            Remover
          </button>
        </div>
      </td>
    </tr>
  );
}