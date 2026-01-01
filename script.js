const incomeForm = document.getElementById("income-form");
const expenseForm = document.getElementById("expense-form");
const list = document.getElementById("list");
const filter = document.getElementById("filter");

const incomeEl = document.getElementById("income");
const expenseEl = document.getElementById("expense");
const balanceEl = document.getElementById("balance");

let income = Number(localStorage.getItem("income")) || 0;
let expenses = JSON.parse(localStorage.getItem("expenses")) || [];

function saveData() {
  localStorage.setItem("income", income);
  localStorage.setItem("expenses", JSON.stringify(expenses));
}

function updateUI() {
  const totalExpense = expenses.reduce((sum, e) => sum + e.amount, 0);

  incomeEl.textContent = `₹${income}`;
  expenseEl.textContent = `₹${totalExpense}`;
  balanceEl.textContent = `₹${income - totalExpense}`;

  renderExpenses();
}

function renderExpenses() {
  list.innerHTML = "";
  const selected = filter.value;

  const filtered =
    selected === "All"
      ? expenses
      : expenses.filter((e) => e.category === selected);

  filtered.forEach((exp) => {
    const li = document.createElement("li");
    li.innerHTML = `
      ${exp.title} (${exp.category})
      <span>₹${exp.amount}</span>
      <span class="delete">✖</span>
    `;

    li.querySelector(".delete").onclick = () => {
      expenses = expenses.filter((e) => e.id !== exp.id);
      saveData();
      updateUI();
    };

    list.appendChild(li);
  });
}

// Add Income
incomeForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const amount = Number(document.getElementById("income-amount").value);
  income += amount;
  saveData();
  updateUI();
  incomeForm.reset();
});

// Add Expense
expenseForm.addEventListener("submit", (e) => {
  e.preventDefault();

  const title = document.getElementById("title").value;
  const amount = Number(document.getElementById("amount").value);
  const category = document.getElementById("category").value;

  expenses.push({
    id: Date.now(),
    title,
    amount,
    category,
  });

  saveData();
  updateUI();
  expenseForm.reset();
});

filter.addEventListener("change", renderExpenses);

updateUI();
