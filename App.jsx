function App() {
  const cards = [
    {
      title: "Total Balance",
      value: "₹2,50,000",
    },
    {
      title: "Total Investment",
      value: "₹1,80,000",
    },
    {
      title: "Profit",
      value: "+₹70,000",
    },
    {
      title: "Stocks",
      value: "12",
    },
  ];

  return (
    <div className="container">
      <h1>Portfolio Analytics Dashboard</h1>

      <div className="card-container">
        {cards.map((card, index) => (
          <div className="card" key={index}>
            <h2>{card.title}</h2>
            <p>{card.value}</p>
          </div>
        ))}
      </div>

      <div className="table-section">
        <h2>Recent Investments</h2>

        <table>
          <thead>
            <tr>
              <th>Company</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>TCS</td>
              <td>₹50,000</td>
              <td>Profit</td>
            </tr>

            <tr>
              <td>Infosys</td>
              <td>₹30,000</td>
              <td>Loss</td>
            </tr>

            <tr>
              <td>HDFC</td>
              <td>₹40,000</td>
              <td>Profit</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;