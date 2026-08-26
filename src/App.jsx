import { useState, useEffect } from 'react';
import './App.css';

function App() {

  const [idEdicao, setIdEdicao] = useState(null);
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [idade, setIdade] = useState('');
  const [curso, setCurso] = useState('');
  const [nota1, setNota1] = useState('');
  const [nota2, setNota2] = useState('');

  
  const [pesquisaNome, setPesquisaNome] = useState('');
  const [filtroCurso, setFiltroCurso] = useState('');

 
  const [alunos, setAlunos] = useState(() => {
    const alunosSalvos = localStorage.getItem('alunos');
    return alunosSalvos ? JSON.parse(alunosSalvos) : [];
  });

  
  useEffect(() => {
    localStorage.setItem('alunos', JSON.stringify(alunos));
  }, [alunos]);

  
  function salvarAluno(event) {
    event.preventDefault();

    if (!nome || !email || !idade || !curso || nota1 === '' || nota2 === '') {
      alert('Por favor, preencha todos os campos e notas.');
      return;
    }

    const n1 = parseFloat(nota1);
    const n2 = parseFloat(nota2);
    const media = (n1 + n2) / 2;
    const situacao = media >= 6 ? 'Aprovado' : 'Reprovado';

    if (idEdicao) {
      
      const listaAtualizada = alunos.map((aluno) =>
        aluno.id === idEdicao
          ? { ...aluno, nome, email, idade, curso, nota1: n1, nota2: n2, media, situacao }
          : aluno
      );
      setAlunos(listaAtualizada);
      setIdEdicao(null);
      alert('Aluno atualizado com sucesso!');
    } else {
     
      const novoAluno = {
        id: Date.now(),
        nome,
        email,
        idade,
        curso,
        nota1: n1,
        nota2: n2,
        media,
        situacao,
      };
      setAlunos([...alunos, novoAluno]);
      alert('Aluno cadastrado com sucesso!');
    }

   
    limparFormulario();
  }

  
  function editarAluno(aluno) {
    setIdEdicao(aluno.id);
    setNome(aluno.nome);
    setEmail(aluno.email);
    setIdade(aluno.idade);
    setCurso(aluno.curso);
    setNota1(aluno.nota1);
    setNota2(aluno.nota2);
  }

  
  function excluirAluno(id) {
    if (window.confirm('Tem certeza que deseja excluir este aluno?')) {
      const novaLista = alunos.filter((aluno) => aluno.id !== id);
      setAlunos(novaLista);
      if (idEdicao === id) limparFormulario();
    }
  }

  function limparFormulario() {
    setIdEdicao(null);
    setNome('');
    setEmail('');
    setIdade('');
    setCurso('');
    setNota1('');
    setNota2('');
  }

  const alunosFiltrados = alunos.filter((aluno) => {
    const matchesNome = aluno.nome.toLowerCase().includes(pesquisaNome.toLowerCase());
    const matchesCurso = filtroCurso === '' || aluno.curso === filtroCurso;
    return matchesNome && matchesCurso;
  });

  return (
    <div className="container">
      <h1>Sistema de Gestão Escolar</h1>


      <div className="card">
        <h2>{idEdicao ? 'Editar Aluno' : 'Cadastrar Aluno'}</h2>
        <form onSubmit={salvarAluno} className="form-grid">
          <div className="form-group">
            <label>Nome:</label>
            <input type="text" value={nome} onChange={(e) => setNome(e.target.value)} placeholder="Nome completo" />
          </div>

          <div className="form-group">
            <label>E-mail:</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="exemplo@email.com" />
          </div>

          <div className="form-group-row">
            <div className="form-group">
              <label>Idade:</label>
              <input type="number" value={idade} onChange={(e) => setIdade(e.target.value)} placeholder="Idade" />
            </div>

            <div className="form-group">
              <label>Curso:</label>
              <select value={curso} onChange={(e) => setCurso(e.target.value)}>
                <option value="">Selecione</option>
                <option value="Desenvolvimento de Sistemas">Desenvolvimento de Sistemas</option>
                <option value="Informática">Informática</option>
                <option value="Administração">Administração</option>
              </select>
            </div>
          </div>

          <div className="form-group-row">
            <div className="form-group">
              <label>Nota 1:</label>
              <input type="number" min="0" max="10" step="0.1" value={nota1} onChange={(e) => setNota1(e.target.value)} placeholder="0.0" />
            </div>

            <div className="form-group">
              <label>Nota 2:</label>
              <input type="number" min="0" max="10" step="0.1" value={nota2} onChange={(e) => setNota2(e.target.value)} placeholder="0.0" />
            </div>
          </div>

          <div className="form-buttons">
            <button type="submit" className="btn-salvar">
              {idEdicao ? 'Atualizar' : 'Cadastrar'}
            </button>
            {idEdicao && (
              <button type="button" className="btn-cancelar" onClick={limparFormulario}>
                Cancelar
              </button>
            )}
          </div>
        </form>
      </div>

     
      <div className="card listagem-section">
        <div className="listagem-header">
          <h2>Alunos Cadastrados</h2>
          <span className="contador">Total: {alunosFiltrados.length} aluno(s)</span>
        </div>

     
        <div className="filtros-grid">
          <input
            type="text"
            placeholder="Pesquisar por nome..."
            value={pesquisaNome}
            onChange={(e) => setPesquisaNome(e.target.value)}
            className="input-busca"
          />

          <select value={filtroCurso} onChange={(e) => setFiltroCurso(e.target.value)} className="select-filtro">
            <option value="">Todos os cursos</option>
            <option value="Desenvolvimento de Sistemas">Desenvolvimento de Sistemas</option>
            <option value="Informática">Informática</option>
            <option value="Administração">Administração</option>
          </select>
        </div>

       
        <div className="table-responsive">
          {alunosFiltrados.length === 0 ? (
            <p className="sem-dados">Nenhum aluno encontrado.</p>
          ) : (
            <table>
              <thead>
                <tr>
                  <th>Nome</th>
                  <th>Curso</th>
                  <th>Idade</th>
                  <th>Nota 1</th>
                  <th>Nota 2</th>
                  <th>Média</th>
                  <th>Situação</th>
                  <th>Ações</th>
                </tr>
              </thead>
              <tbody>
                {alunosFiltrados.map((aluno) => (
                  <tr key={aluno.id}>
                    <td data-label="Nome">
                      <div className="aluno-info">
                        <strong>{aluno.nome}</strong>
                        <span className="aluno-email">{aluno.email}</span>
                      </div>
                    </td>
                    <td data-label="Curso">{aluno.curso}</td>
                    <td data-label="Idade">{aluno.idade} anos</td>
                    <td data-label="Nota 1">{aluno.nota1.toFixed(1)}</td>
                    <td data-label="Nota 2">{aluno.nota2.toFixed(1)}</td>
                    <td data-label="Média"><strong>{aluno.media.toFixed(1)}</strong></td>
                    <td data-label="Situação">
                      <span className={`badge ${aluno.situacao.toLowerCase()}`}>
                        {aluno.situacao}
                      </span>
                    </td>
                    <td data-label="Ações">
                      <div className="acoes-botoes">
                        <button className="btn-editar" onClick={() => editarAluno(aluno)}>
                          Editar
                        </button>
                        <button className="btn-excluir" onClick={() => excluirAluno(aluno.id)}>
                          Excluir
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}

export default App;
