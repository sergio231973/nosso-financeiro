import { useState, useEffect } from "react";
import "./App.css";



function App() {

const [contas, setContas] = useState(
  JSON.parse(localStorage.getItem("contas")) || [
    {
      nome: "CPF Sergio",
      lancamentos: JSON.parse(
        localStorage.getItem("lancamentos")
      ) || []
    },
    {
      nome: "Cafeteria El Imperio",
      lancamentos: []
    }
  ]
);

const [contaAtiva, setContaAtiva] = useState(0);

const contaSelecionada = contas[contaAtiva];
const lancamentosConta =
  contaSelecionada.lancamentos;
  const atualizarContaAtual = (novosLancamentos) => {
  const novasContas = [...contas];

  novasContas[contaAtiva] = {
    ...novasContas[contaAtiva],
    lancamentos: novosLancamentos,
  };

  setContas(novasContas);
};

const [lancamentos, setLancamentos] = useState(
  JSON.parse(localStorage.getItem("lancamentos")) || []
);

const [valor, setValor] = useState("");
const [descricao, setDescricao] = useState("");
const [editando, setEditando] = useState(null);
const [menuAberto, setMenuAberto] = useState(false);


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

    atualizarContaAtual([
  ...lancamentosConta,
  novo
]);
  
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

    atualizarContaAtual([
  ...lancamentosConta,
  novo
]);
  

    setDescricao("");
    setValor("");
  };
const excluirLancamento = (index) => {
  const novaLista = lancamentosConta.filter(
    (_, i) => i !== index
  );

  atualizarContaAtual(novaLista);
};

const salvarEdicao = () => {
  const listaAtualizada = [...lancamentosConta];

  listaAtualizada[editando] = {
    ...listaAtualizada[editando],
    descricao,
    valor: Number(valor),
  };

  atualizarContaAtual(listaAtualizada);

  setDescricao("");
  setValor("");
  setEditando(null);
};

const editarLancamento = (index) => {
  const item = lancamentosConta[index];

  setDescricao(item.descricao);
  setValor(item.valor);

  setEditando(index);
};

const renomearConta = () => {
  const novoNome = prompt(
    "Novo nome da conta:",
    contaSelecionada.nome
  );

  if (!novoNome) return;

  const novasContas = [...contas];

  novasContas[contaAtiva].nome = novoNome;

  setContas(novasContas);
};

const excluirConta = () => {
  if (contas.length === 1) {
    alert("Você não pode excluir a última conta!");
    return;
  }

  const confirmar = window.confirm(
    `Deseja excluir a conta "${contaSelecionada.nome}"?`
  );

  if (!confirmar) return;

  const novasContas = contas.filter(
    (_, index) => index !== contaAtiva
  );

  setContas(novasContas);
  setContaAtiva(0);
};

  const receitas = lancamentosConta
  .filter((item) => item.tipo === "receita")
  .reduce((total, item) => total + item.valor, 0);

  const despesas = lancamentosConta
  .filter((item) => item.tipo === "despesa")
  .reduce((total, item) => total + item.valor, 0);

  const saldo = receitas - despesas;
  
 useEffect(() => {
  localStorage.setItem(
    "contas",
    JSON.stringify(contas)
  );
}, [contas]);

  return (
    <div className="container">
      <div className="topo">
  <h1>🏠 Nosso Financeiro</h1>

 <button
  className="menu-btn"
  onClick={() => setMenuAberto(!menuAberto)}
 >
  ☰ Menu
 </button>
 

  {menuAberto && (
    <div className="menu-dropdown">
      <p
  onClick={() => {
    const nomes = contas
      .map((conta, index) => `${index} - ${conta.nome}`)
      .join("\n");

    const escolha = prompt(
      `Escolha uma conta:\n\n${nomes}`
    );

    if (escolha === null) return;

    const indice = Number(escolha);

    if (
      indice >= 0 &&
      indice < contas.length
    ) {
      setContaAtiva(indice);
    }
  }}
>
  📁 Trocar Conta
</p>
<p>
  Conta ativa: {contaSelecionada.nome}
</p>
      <p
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
</p>

      <p onClick={renomearConta}>
  ✏️ Renomear Conta
</p>
      <p onClick={excluirConta}>
        🗑️ Excluir Conta
     </p>
      <p>⚙️ Configurações</p>
    </div>
  )}
</div>

<h3>📁 Conta Atual: {contaSelecionada.nome}</h3>
<p>
 📊 Total de lançamentos: {lancamentosConta.length}
</p>

<p>
 💰 Receitas: {
   lancamentosConta.filter(
     item => item.tipo === "receita"
   ).length
 }
</p>

<p>
 🧾 Despesas: {
   lancamentosConta.filter(
     item => item.tipo === "despesa"
   ).length
 }
</p>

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

        {lancamentosConta.map((item, index) => (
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
