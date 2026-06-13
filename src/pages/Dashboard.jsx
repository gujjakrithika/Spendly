import {
  PieChart,
  Pie,
  Cell,
  Tooltip,
  Legend,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
} from "recharts";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
export default function Dashboard() {
    const COLORS = [
  "#f97316",
  "#3b82f6",
  "#10b981",
  "#8b5cf6",
  "#ef4444",
  "#eab308",
];
    const [showBucketForm, setShowBucketForm] = useState(false);
    const [bucketName, setBucketName] = useState("");
    const [budgetAmount, setBudgetAmount] = useState("");
    const [showTransactionForm, setShowTransactionForm] = useState(false);
    const [selectedBucket, setSelectedBucket] = useState("");
    const [transactionAmount, setTransactionAmount] = useState("");
    const [transactions, setTransactions] = useState([]);
    const [backendBuckets, setBackendBuckets] = useState([]);
    const income = 20000;
    const [selectedMonth, setSelectedMonth] = useState("All");
    const navigate = useNavigate();
    const filteredTransactions =
  selectedMonth === "All"
    ? transactions
    : transactions.filter((transaction) => {
        const month = new Date(
          transaction.date
        ).toLocaleString("default", {
          month: "long",
          year: "numeric",
        });

        return month === selectedMonth;
      });
    const expenses = filteredTransactions.reduce(
  (total, transaction) =>
    total + Number(transaction.amount),
  0
);
    const balance = income - expenses;
    useEffect(() => {
      if (localStorage.getItem("isLoggedIn") !== "true") {
  navigate("/login");
  return;
}
  fetch("http://localhost:5000/buckets")
    .then((response) => response.json())
    .then((data) => {
      setBackendBuckets(data);
    });

  fetch("http://localhost:5000/transactions")
    .then((response) => response.json())
    .then((data) => {
      setTransactions(data);
    });
}, []);
    const chartData = backendBuckets.map((bucket) => {
  const spent = filteredTransactions
    .filter(
      (transaction) =>
        transaction.bucket === bucket.name
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  return {
    name: bucket.name,
    value: spent,
  };
});
const monthlyExpenses = {};

transactions.forEach((transaction) => {
  const month = new Date(
    transaction.date
  ).toLocaleString("default", {
    month: "long",
    year: "numeric",
  });

  monthlyExpenses[month] =
    (monthlyExpenses[month] || 0) +
    Number(transaction.amount);
});
const monthlyData = Object.entries(
  monthlyExpenses
).map(([month, amount]) => ({
  month,
  amount,
}));
const availableMonths = [
  "All",
  ...new Set(
    transactions.map((transaction) =>
      new Date(transaction.date).toLocaleString(
        "default",
        {
          month: "long",
          year: "numeric",
        }
      )
    )
  ),
];

 return (
    <div
      className="min-h-screen p-8"
      style={{
        backgroundColor: "#f8f1e7",
        color: "#2B2B2B",
      }}
    >
      <div className="flex justify-between items-center">

  <h1 className="text-4xl font-bold">
  Welcome Back, {localStorage.getItem("userName")} 👋
</h1>

  <div className="flex items-center gap-3">

  <select
    value={selectedMonth}
    onChange={(e) =>
      setSelectedMonth(e.target.value)
    }
    className="p-2 rounded-xl bg-[#FFF9F2] shadow-lg"
  >
    {availableMonths.map((month, index) => (
      <option key={index}>
        {month}
      </option>
    ))}
  </select>

  <button
    onClick={() => {
      localStorage.removeItem("isLoggedIn");
      navigate("/login");
    }}
    className="px-4 py-2 rounded-xl bg-[#FFF9F2] shadow-lg"
  >
    Logout
  </button>

</div>

</div>
      <p className="text-gray-600 mt-2">
        Here's your financial overview.
      </p>

      {/* Summary Cards */}
      <div className="grid md:grid-cols-3 gap-6 mt-10">

        <div className="bg-[#FFF9F2] p-6 rounded-3xl shadow-lg">
          <p className="text-blue-700">Total Balance</p>
          <h2 className="text-3xl font-bold mt-2 text-orange-500">
            ₹{balance}
          </h2>
        </div>

        <div className="bg-[#FFF9F2] p-6 rounded-3xl shadow-lg">
          <p className="text-blue-700">Income</p>
          <h2 className="text-3xl font-bold text-orange-500 mt-2">
            ₹{income}
          </h2>
        </div>

        <div className="bg-[#FFF9F2] p-6 rounded-3xl shadow-lg">
          <p className="text-blue-700">Expenses</p>
          <h2 className="text-3xl font-bold text-orange-500 mt-2">
            ₹{expenses}
          </h2>
        </div>

      </div>
      <div className="grid md:grid-cols-2 gap-6 mt-10">
      <div className="bg-[#FFF9F2] p-6 rounded-3xl shadow-lg mt-10 mb-6">
  <h2 className="text-xl font-bold text-blue-700 mb-4">
    Monthly Spending Trend
  </h2>

  <LineChart
  width={400}
  height={250}
  data={monthlyData}
>
  <CartesianGrid strokeDasharray="3 3" />

  <XAxis dataKey="month" />

  <YAxis />

  <Tooltip />

  <Line
    type="monotone"
    dataKey="amount"
    stroke="#f97316"
    strokeWidth={3}
  />
</LineChart>
</div>
      <div className="bg-[#FFF9F2] p-6 rounded-3xl shadow-lg">
  <h2 className="text-xl font-bold text-blue-700 mb-4">
    Spending by Bucket
  </h2>

  <PieChart width={400} height={300}>
    <Pie
  data={chartData}
  dataKey="value"
  nameKey="name"
  label={({ percent }) =>
    `${(percent * 100).toFixed(0)}%`
  }
>
  {chartData.map((entry, index) => (
    <Cell
      key={index}
      fill={COLORS[index % COLORS.length]}
    />
  ))}
</Pie>
    <Tooltip />
    <Legend />
  </PieChart>
</div>
</div>      
    {/* Budget Buckets */}
<div className="mt-12">

      <div className="flex justify-between items-center mb-6">

  <h2 className="text-2xl font-bold">
    Budget Buckets
  </h2>

  <button
  onClick={() => setShowBucketForm(!showBucketForm)}
  className="bg-orange-500 text-white px-4 py-2 rounded-xl"
  >
    + Add Bucket
  </button>

</div>
 {showBucketForm && (
  <div className="bg-[#FFF9F2] p-6 rounded-3xl shadow-lg mb-6">
    <div className="bg-[#FFF9F2] p-6 rounded-3xl shadow-lg mb-6">

  <h3 className="text-lg font-semibold mb-4">
    Create New Bucket
  </h3>

  <input
  type="text"
  placeholder="Bucket Name"
  value={bucketName}
  onChange={(e) => setBucketName(e.target.value)}
  className="w-full p-3 border rounded-xl mb-3"
/>

  <input
  type="number"
  placeholder="Budget Amount"
  value={budgetAmount}
  onChange={(e) => setBudgetAmount(e.target.value)}
  className="w-full p-3 border rounded-xl mb-4"
/>

  <button
  onClick={() => {
    const newBucket = {
  name: bucketName,
  budget: Number(budgetAmount),
  spent: 0,
};

fetch("http://localhost:5000/buckets", {
  method: "POST",
  headers: {
    "Content-Type": "application/json",
  },
  body: JSON.stringify(newBucket),
}).then(() => {
  return fetch("http://localhost:5000/buckets");
})
.then((response) => response.json())
.then((data) => {
  setBackendBuckets(data);
});

setBucketName("");
setBudgetAmount("");
setShowBucketForm(false);
  }}
  className="bg-orange-500 text-white px-5 py-2 rounded-xl"
>
  Create Bucket
</button>

</div>
  </div>
)}
  <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">

    {backendBuckets.map((bucket, index) => {

  const spent = filteredTransactions
    .filter(
      (transaction) =>
        transaction.bucket === bucket.name
    )
    .reduce(
      (total, transaction) =>
        total + Number(transaction.amount),
      0
    );

  return (
  <div
    key={index}
    className="bg-[#FFF9F2] p-6 rounded-3xl shadow-lg"
  >
    <div className="flex justify-between items-center">

  <h3 className="text-xl font-semibold">
    📁 {bucket.name}
  </h3>

  <button
    onClick={() => {
  fetch(
    `http://localhost:5000/buckets/${bucket._id}`,
    {
      method: "DELETE",
    }
  )
    .then(() =>
      fetch("http://localhost:5000/buckets")
    )
    .then((response) => response.json())
    .then((data) => {
      setBackendBuckets(data);
    });
}}
    className="text-red-500 hover:text-red-700 font-bold text-xs"
  >
    ✕
  </button>

</div>
    
    <p className="text-gray-500 mt-2">
  Budget: ₹{bucket.budget}
</p>

    <p className="text-orange-500 font-medium mt-2">
  Spent: ₹{spent}
</p>
<div className="w-full bg-gray-200 rounded-full h-3 mt-4">
  <div
    className="bg-orange-500 h-3 rounded-full"
    style={{
  width: `${Math.min(
    (spent / bucket.budget) * 100,
    100
  )}%`,
}}
  ></div>
</div>
<p className="text-sm text-gray-500 mt-2">
  {Math.min(
  Number(((spent / bucket.budget) * 100).toFixed(0)),
  100
)}% used
</p>
<p className="text-sm text-blue-600 mt-1">
  ₹{bucket.budget - spent} remaining
</p>
  </div>
  );
})}
  </div>

</div>
{/* Recent Transactions */}
<div className="mt-12">

  <div className="flex justify-between items-center mb-6">

  <h2 className="text-2xl font-bold">
    Recent Transactions
  </h2>

  <button
  onClick={() => setShowTransactionForm(!showTransactionForm)}
  className="bg-blue-500 text-white px-4 py-2 rounded-xl hover:bg-blue-600 transition"
>
  + Add Transaction
</button>
</div>
{showTransactionForm && (
  <div className="bg-[#FFF9F2] p-6 rounded-3xl shadow-lg mb-6">

    <h3 className="text-lg font-semibold mb-4">
      Add Transaction
    </h3>

    <select
  value={selectedBucket}
  onChange={(e) => setSelectedBucket(e.target.value)}
  className="w-full p-3 border rounded-xl mb-3"
>
  <option value="">Select Bucket</option>


  {backendBuckets.map((bucket, index) => (
  <option key={index}>
    {bucket.name}
  </option>
))}
</select>

    <input
  type="number"
  placeholder="Amount"
  value={transactionAmount}
  onChange={(e) => setTransactionAmount(e.target.value)}
  className="w-full p-3 border rounded-xl mb-4"
/>

    <button
  onClick={() => {
  const newTransaction = {
    bucket: selectedBucket,
    amount: Number(transactionAmount),
    date: new Date().toISOString(),
  };

  fetch("http://localhost:5000/transactions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTransaction),
  })
    .then(() =>
      fetch("http://localhost:5000/transactions")
    )
    .then((response) => response.json())
    .then((data) => {
      setTransactions(data);
    });

  const updatedBuckets = backendBuckets.map((bucket) => {
    if (bucket.name === selectedBucket) {
      return {
        ...bucket,
        spent: bucket.spent + Number(transactionAmount),
      };
    }

    return bucket;
  });

  setBackendBuckets(updatedBuckets);

  setSelectedBucket("");
  setTransactionAmount("");
  setShowTransactionForm(false);
}}
  className="bg-blue-500 text-white px-5 py-2 rounded-xl"
>
  Add Transaction
</button>
  </div>
)}

  <div className="bg-[#FFF9F2] rounded-3xl shadow-lg p-6">

    {filteredTransactions.map((transaction, index) => (
  <div
    key={index}
    className="flex justify-between items-center py-3 border-t border-gray-200"
  >
    <div>
      <p className="font-medium">
        {transaction.bucket}
      </p>

      
    </div>

    <div className="flex items-center gap-3">
  <p className="text-red-500 font-semibold">
    -₹{transaction.amount}
  </p>

  <button
    onClick={() => {
  fetch(
    `http://localhost:5000/transactions/${transaction._id}`,
    {
      method: "DELETE",
    }
  )
    .then(() =>
      fetch("http://localhost:5000/transactions")
    )
    .then((response) => response.json())
    .then((data) => {
      setTransactions(data);
    });
}}
    className="text-red-500 hover:text-red-700 hover:bg-red-50 text-xs font-bold px-2 py-1 rounded transition"
  >
    ✕
  </button>
</div>
  </div>
))}
  </div>

</div>
    </div>
  );
}