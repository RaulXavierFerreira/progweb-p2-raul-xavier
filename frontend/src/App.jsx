import { useRef, useState } from 'react';
import { Aviso } from './components/Aviso';
import { alunosIniciais } from './data/alunos';
import { prepararAluno } from './services/alunoRegras';
import { FormAluno } from './components/FormAluno';
import { ListaAlunos } from './components/ListaAlunos';

export default function App() {
  const [alunos, setAlunos] = useState(alunosIniciais);
  const [busca, setBusca] = useState('');
  const [alunoEditando, setAlunoEditando] = useState(null);
  const [aviso, setAviso] = useState(null); // { tipo: 'success' | 'danger', texto: string }

  const buscaRef = useRef(null);

  const termo = busca.trim().toLowerCase();
  const alunosFiltrados = termo
    ? alunos.filter(
        (a) =>
          a.nome.toLowerCase().includes(termo) ||
          String(a.cpf).toLowerCase().includes(termo)
      )
    : alunos;

  function salvarAluno(dadosBrutos) {
    try {
      const dados = prepararAluno(dadosBrutos);

      if (alunoEditando) {
        setAlunos((atual) =>
          atual.map((a) => (a.id === alunoEditando.id ? { ...a, ...dados } : a))
        );
        setAviso({ tipo: 'success', texto: 'Aluno atualizado com sucesso.' });
        setAlunoEditando(null);
      } else {
        const proximoId = alunos.length ? Math.max(...alunos.map((a) => a.id)) + 1 : 1;
        setAlunos((atual) => [...atual, { id: proximoId, ...dados }]);
        setAviso({ tipo: 'success', texto: 'Aluno cadastrado com sucesso.' });
      }
      return true;
    } catch (erro) {
      setAviso({ tipo: 'danger', texto: erro.message });
      return false;
    }
  }

  function removerAluno(id) {
  const aluno = alunos.find((a) => a.id === id);
  if (!aluno) return;
  if (!window.confirm(`Remover o aluno "${aluno.nome}"?`)) return;

  setAlunos((atual) => atual.filter((a) => a.id !== id));
  if (alunoEditando?.id === id) setAlunoEditando(null);
  setAviso({ tipo: 'success', texto: `Aluno "${aluno.nome}" removido com sucesso.` });

  buscaRef.current?.focus();
}

  return (
    <div className="bg-body-tertiary min-vh-100">
      <header className="bg-primary text-white py-3 mb-4">
        <div className="container">
          <h1 className="h3 mb-0">GymFlow OS · Sistema da Academia</h1>
          <p className="mb-0 small">Projeto 2 em React — Gestão de Alunos</p>
        </div>
      </header>

      <main className="container">
        <Aviso aviso={aviso} />

        <section className="row g-4 mb-5" aria-labelledby="titulo-alunos">
          <div className="col-lg-4">
            <div className="card shadow-sm">
              <div className="card-header">
                <h2 id="titulo-alunos" className="h5 mb-0">
                  {alunoEditando ? `Editando aluno #${alunoEditando.id}` : 'Novo aluno'}
                </h2>
              </div>
              <FormAluno
                key={alunoEditando ? alunoEditando.id : 'novo'}
                alunoEditando={alunoEditando}
                onSalvar={salvarAluno}
                onCancelar={() => setAlunoEditando(null)}
              />
            </div>
          </div>

          <div className="col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <div className="mb-3">
                  <label htmlFor="busca-aluno" className="form-label">Buscar aluno</label>
                  <input
                    ref={buscaRef}
                    id="busca-aluno"
                    type="search"
                    className="form-control"
                    placeholder="Filtrar por nome ou CPF..."
                    value={busca}
                    onChange={(e) => setBusca(e.target.value)}
                  />
                </div>

                <ListaAlunos
                  alunos={alunosFiltrados}
                  termoBusca={busca}
                  onEditar={setAlunoEditando}
                  onRemover={removerAluno}
                />
              </div>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}