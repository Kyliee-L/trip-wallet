import { useState, useEffect } from "react";
import "./App.css"; // 🔥 1. 引入剛剛寫好的靚靚 CSS！

function App() {
  const [expenses, setExpenses] = useState(() => {
    const savedData = localStorage.getItem("tripExpenses");
    return savedData ? JSON.parse(savedData) : [];
  });

  // 🔥 2. 新增 Budget 狀態 (預設 $10000，並加入 Local Storage 記憶)
  const [budget, setBudget] = useState(() => {
    const savedBudget = localStorage.getItem("tripBudget");
    return savedBudget ? parseFloat(savedBudget) : 10000;
  });

  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");

  // 🔥 3. 存檔：現在同時 Save expenses 同 budget
  useEffect(() => {
    localStorage.setItem("tripExpenses", JSON.stringify(expenses));
    localStorage.setItem("tripBudget", budget.toString());
  }, [expenses, budget]);

  const addExpense = (e) => {
    e.preventDefault();
    if (!name || !amount) return;
    const newExpense = { id: Date.now(), name: name, amount: parseFloat(amount) };
    setExpenses([...expenses, newExpense]);
    setName(""); setAmount("");
  };

  const deleteExpense = (idToDelete) => {
    setExpenses(expenses.filter((item) => item.id !== idToDelete));
  };

  const totalSpent = expenses.reduce((total, item) => total + item.amount, 0);

  // 🔥 4. 計算進度條百分比 (Math.min 確保就算超支，條 Bar 最多都係 100% 滿)
  const percentage = Math.min((totalSpent / budget) * 100, 100) || 0;
  
  // 🔥 5. 動態顏色：超過 100% 變紅色警告，否則係健康嘅綠色
  const barColor = totalSpent > budget ? "#e74c3c" : "#2ecc71";

  return (
    <div className="app-container">
      <div className="header">
        <h1>✈️ TripWallet</h1>
        <p>My Travel Budget Planner</p>
      </div>

      {/* 預算與進度條顯示區 */}
      <div className="budget-section">
        <div style={{ marginBottom: "10px" }}>
          <strong>Total Budget: $</strong>
          {/* 讓玩家可以自己改 Budget */}
          <input 
            type="number" 
            value={budget} 
            onChange={(e) => setBudget(e.target.value)}
            style={{ width: "80px", border: "none", background: "transparent", borderBottom: "1px solid #bdc3c7", fontWeight: "bold", fontSize: "16px", outline: "none", textAlign: "center" }}
          />
        </div>
        
        <h2 style={{ margin: "0", color: totalSpent > budget ? "#e74c3c" : "#2c3e50" }}>
          Spent: ${totalSpent} / ${budget}
        </h2>
        
        {/* 動態進度條 */}
        <div className="progress-bar-bg">
          <div 
            className="progress-bar-fill" 
            style={{ width: `${percentage}%`, backgroundColor: barColor }}
          ></div>
        </div>
      </div>

      <form className="form-group" onSubmit={addExpense}>
        <input type="text" placeholder="e.g. Flight ✈️" value={name} onChange={(e) => setName(e.target.value)} />
        <input type="number" placeholder="$" value={amount} onChange={(e) => setAmount(e.target.value)} style={{width: "80px", flex: "none"}} />
        <button type="submit">Add</button>
      </form>

      <ul className="expense-list">
        {expenses.map((item) => (
          <li key={item.id} className="expense-item">
            <span><strong>{item.name}</strong> : ${item.amount}</span>
            <button onClick={() => deleteExpense(item.id)}>❌</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;