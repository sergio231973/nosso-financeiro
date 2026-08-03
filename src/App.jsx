import "./App.css";

function App() {
  return (
    <div className="container">
      <h1>🏠 Nosso Financeiro</h1>

      <h2>Boa noite, Sergio! 👋</h2>

      <p>Organizando o futuro, juntos ❤️</p>

      <div className="cards">
        <div className="card receita">
          <h3>💰 Receitas</h3>
          <h2>R$ 0,00</h2>
        </div>

        <div className="card despesa">
          <h3>🧾 Despesas</h3>
          <h2>R$ 0,00</h2>
        </div>

        <div className="card saldo">
          <h3>📊 Saldo</h3>
          <h2>R$ 0,00</h2>
        </div>
      </div>
    </div>
  );
}

export default App;
``
