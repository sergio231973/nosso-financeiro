import { useState, useEffect } from "react";
import "./App.css";



function App() {

const [contas, setContas] = useState([
  {
    nome: "CPF Sergio",
    lancamentos: []
  },
  {
    nome: "Cafeteria El Imperio",
    lancamentos: []
  }
]);

const [contaAtiva, setContaAtiva] = useState(0);

const contaSelecionada = contas[contaAtiva];

const [lancamentos, setLancamentos] = useState(
  JSON.parse(localStorage.getItem("lancamentos")) || []
);

const [valor, setValor] = useState("");
const [descricao, setDescricao] = useState("");
const [editando, setEditando] = useState(null);

  const adicionarReceita = () => {
    if (!descricao || !valor) {
      alert("Preencha descrição e valor!");
      return;
    }

    const novo = {
      tipo: "receita",
      descricao,
      valor: Number(valor),
    };

    setLancamentos([...lancamentos, novo]);
  
    setDescricao("");
    setValor("");
  };

     const adicionarDespesa = () => {
  if (!descricao || !valor) {
    alert("Preencha descrição e valor!");
    return;
  }

  const novo = {
    tipo: "despesa",
    descricao,
    valor: Number(valor),
  };

    setLancamentos([...lancamentos, novo]);
  

    setDescricao("");
    setValor("");
  };
const excluirLancamento = (index) => {
  const novaLista = lancamentos.filter(
    (_, i) => i !== index
  );

  setLancamentos(novaLista);
};

const salvarEdicao = () => {
  const listaAtualizada = [...lancamentos];

  listaAtualizada[editando] = {
    ...listaAtualizada[editando],
    descricao,
    valor: Number(valor),
  };

  setLancamentos(listaAtualizada);

  setDescricao("");
  setValor("");
  setEditando(null);
};

const editarLancamento = (index) => {
  const item = lancamentos[index];

  setDescricao(item.descricao);
  setValor(item.valor);

  setEditando(index);
};

  const receitas = lancamentos
  .filter((item) => item.tipo === "receita")
  .reduce((total, item) => total + item.valor, 0);

  const despesas = lancamentos
  .filter(item => item.tipo === "despesa")
  .reduce((total, item) => total + item.valor, 0);

  const saldo = receitas - despesas;
  
 useEffect(() => {
  localStorage.setItem(
    "lancamentos",
    JSON.stringify(lancamentos)
  );
  }, [lancamentos]);

  return (
    <div className="container">
      <div className="topo">
  <h1>🏠 Nosso Financeiro</h1>

  <select
    value={contaAtiva}
    onChange={(e) => setContaAtiva(Number(e.target.value))}
  >
    {contas.map((conta, index) => (
      <option key={index} value={index}>
        {conta.nome}
      </option>
    ))}
  </select>
  <button
  onClick={() => {
    const nome = prompt("Nome da nova conta:");

    if (!nome) return;

    setContas([
      ...contas,
      {
        nome,
        lancamentos: []
      }
    ]);
  }}
>
  ➕ Nova Conta
</button>
</div>

<h3>📁 Conta Atual: {contaSelecionada.nome}</h3>
      <h2>Bom dia, Sergio! 👋</h2>

      <p>Organizando o futuro, juntos ❤️</p>

      <div className="cards">
        <div className="card receita">
          <h3>💰 Receitas</h3>
          <h2>R$ {receitas.toFixed(2)}</h2>
        </div>

        <div className="card despesa">
          <h3>🧾 Despesas</h3>
          <h2>R$ {despesas.toFixed(2)}</h2>
        </div>

        <div className="card saldo">
          <h3>📊 Saldo</h3>
          <h2>R$ {saldo.toFixed(2)}</h2>
        </div>
      </div>

      <div className="card formulario">
        <h3>Novo Lançamento</h3>

        <input
          type="text"
          placeholder="Descrição"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
        />

        <input
          type="number"
          placeholder="Digite um valor"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
        />

        <div className="botoes">
  {editando !== null ? (
    <button onClick={salvarEdicao}>
      💾 Salvar Alteração
    </button>
  ) : (
    <>
      <button onClick={adicionarReceita}>
        ➕ Receita
      </button>

      <button onClick={adicionarDespesa}>
        ➖ Despesa
      </button>
    </>
  )}
</div>

             <div style={{ marginTop: "20px" }}>
        <h3>Últimos Lançamentos</h3>

        {lancamentos.map((item, index) => (
          <div
            key={index}
            style={{
              display: "flex",
              justifyContent: "space-between",
              marginBottom: "8px",
            }}
          >
            <span>
              {item.tipo === "receita" ? "💰" : "🧾"}{" "}
              {item.descricao} - R$ {item.valor}
            </span>

            <div>
              <button onClick={() => editarLancamento(index)}>
                ✏️
              </button>

              <button onClick={() => excluirLancamento(index)}>
                🗑️
              </button>
            </div>
          </div>
        ))}
      </div>

    </div>
  </div>
);
}

export default App;

