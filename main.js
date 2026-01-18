const balance = document.getElementById("balance");
const income = document.getElementById("income-amount");
const expense = document.getElementById("expenses-amount");
const transactionList = document.getElementById("transaction-list");
const transactionForm = document.getElementById("transaction-form");
const description = document.getElementById("description");
const amount = document.getElementById("amount");

let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

transactionForm.addEventListener("submit", addTransaction);

function addTransaction(e) {
  e.preventDefault();

  // Get Form values
  const descriptions = description.value.trim();
  const amounts = parseFloat(amount.value);

  transactions.push({
    id: Date.now(),
    description: descriptions,
    amount: amounts,
  });

  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionToList();
  updateSumary();

  transactionForm.reset();
}

function updateTransactionToList() {
  transactionList.innerHTML = ``;

  const sortedTransactions = [...transactions].reverse();

  sortedTransactions.forEach((transaction) => {
    const transactionEl = createTransactionElement(transaction);

    transactionList.appendChild(transactionEl);
  });
}

function createTransactionElement(transaction) {
  const li = document.createElement("li");

  li.classList.add("transaction");
  li.classList.add(transaction.amount > 0 ? "income" : "expenses");

  li.innerHTML = `<span>${transaction.description}</span>
    <span>
    ${formatCurrency(transaction.amount)}
    <button class="delete-btn" onclick = "removeTransaction(${transaction.id})">x</button>
    </span>
    `;

  return li;
}

function updateSumary() {
  const balances = transactions.reduce(
    (acc, transaction) => acc + transaction.amount,
    0,
  );

  const incomes = transactions
    .filter((transaction) => transaction.amount > 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  const expenses = transactions
    .filter((transaction) => transaction.amount < 0)
    .reduce((acc, transaction) => acc + transaction.amount, 0);

  // update to ui
  balance.textContent = formatCurrency(balances);
  income.textContent = formatCurrency(incomes);
  expense.textContent = formatCurrency(expenses);
}

function formatCurrency(number) {
  return new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  }).format(number);
}

function removeTransaction(id) {
  // filter out the one we wanted to delete
  transactions = transactions.filter((transaction) => transaction.id !== id);

  localStorage.setItem("transactions", JSON.stringify(transactions));

  updateTransactionToList();
  updateSumary();
}

// Initial
updateTransactionToList();
updateSumary();
