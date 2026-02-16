import { useEffect, useState } from "react";
import API from "../services/api";

function Explorer() {
  const [transactions, setTransactions] = useState([]);

  const fetchData = async () => {
    const res = await API.get("/transactions");
    setTransactions(res.data.transactions);
  };

  useEffect(() => {
    fetchData();
  }, []);

  return (
    <div>
      <h2>Transactions</h2>
      {transactions.map(t => (
        <div key={t._id}>
          {t.title} - ₹{t.amount}
        </div>
      ))}
    </div>
  );
}

export default Explorer;
