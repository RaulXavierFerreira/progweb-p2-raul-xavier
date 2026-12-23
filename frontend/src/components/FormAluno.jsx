import { useState } from 'react';

export function FormAluno({ alunoEditando, onSalvar, onCancelar }) {
  const [nome, setNome] = useState(alunoEditando?.nome ?? '');
  const [cpf, setCpf] = useState(alunoEditando?.cpf ?? '');
  const [email, setEmail] = useState(alunoEditando?.email ?? '');

  function handleSubmit(e) {
    e.preventDefault();
    const sucesso = onSalvar({ nome, cpf, email });
    if (sucesso && !alunoEditando) {
      setNome('');
      setCpf('');
      setEmail('');
    }
  }

  return (
    <form onSubmit={handleSubmit} className="card-body" noValidate>
      <div className="mb-3">
        <label htmlFor="aluno-nome" className="form-label">Nome completo</label>
        <input
          id="aluno-nome"
          type="text"
          className="form-control"
          placeholder="Ex: Lucas Mendes"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          required
        />
      </div>

      <div className="mb-3">
        <label htmlFor="aluno-cpf" className="form-label">CPF</label>
        <input
          id="aluno-cpf"
          type="text"
          className="form-control"
          inputMode="numeric"
          maxLength={14}
          placeholder="000.000.000-00"
          aria-describedby="dica-cpf"
          value={cpf}
          onChange={(e) => setCpf(e.target.value)}
          required
        />
        <div id="dica-cpf" className="form-text">
          Digite os 11 números (ex: 123.456.789-00).
        </div>
      </div>

      <div className="mb-3">
        <label htmlFor="aluno-email" className="form-label">E-mail (opcional)</label>
        <input
          id="aluno-email"
          type="email"
          className="form-control"
          placeholder="ex: lucas@email.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <div className="d-flex gap-2">
        <button type="submit" className="btn btn-primary">
          {alunoEditando ? 'Salvar alterações' : 'Cadastrar aluno'}
        </button>
        {alunoEditando && (
          <button
            type="button"
            className="btn btn-outline-secondary"
            onClick={onCancelar}
          >
            Cancelar
          </button>
        )}
      </div>
    </form>
  );
}