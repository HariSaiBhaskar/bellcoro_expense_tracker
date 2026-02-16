import { useEffect, useState } from "react";
import API from "../services/api";

function Dashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    API.get("/transactions/dashboard")
      .then(res => setData(res.data));
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div>
      <h2>Total Expense: ₹{data.total}</h2>
      <a href="/explorer">Go to Explorer</a>
    </div>
  );
}

export default Dashboard;
