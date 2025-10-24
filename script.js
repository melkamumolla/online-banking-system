const loginContainer = document.getElementById("login-container");
const dashboard = document.getElementById("dashboard");
const loginBtn = document.getElementById("loginBtn");
const logoutBtn = document.getElementById("logoutBtn");
const userDisplay = document.getElementById("userDisplay");
const balanceDisplay = document.getElementById("balance");
const transferBtn = document.getElementById("transferBtn");
const transactionList = document.getElementById("transactionList");

let balance = 5000;
let transactions = [];

loginBtn.addEventListener("click", () => {
  const username = document.getElementById("username").value.trim();
  const password = document.getElementById("password").value.trim();

  if (username === "user" && password === "1234") {
    loginContainer.classList.add("hidden");
    dashboard.classList.remove("hidden");
    userDisplay.textContent = username;
  } else {
    alert("Invalid username or password");
  }
});

logoutBtn.addEventListener("click", () => {
  dashboard.classList.add("hidden");
  loginContainer.classList.remove("hidden");
});

transferBtn.addEventListener("click", () => {
  const recipient = document.getElementById("transferTo").value.trim();
  const amount = parseFloat(document.getElementById("transferAmount").value);

  if (!recipient || isNaN(amount) || amount <= 0) {
    alert("Please enter valid transfer details.");
    return;
  }

  if (amount > balance) {
    alert("Insufficient balance!");
    return;
  }

  balance -= amount;
  balanceDisplay.textContent = `$${balance.toFixed(2)}`;

  const transaction = {
    type: "Transfer",
    recipient,
    amount,
    date: new Date().toLocaleString(),
  };

  transactions.unshift(transaction);
  updateTransactions();

  document.getElementById("transferTo").value = "";
  document.getElementById("transferAmount").value = "";
});

function updateTransactions() {
  transactionList.innerHTML = "";
  transactions.forEach((tx) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <strong>${tx.type}</strong> to <b>${tx.recipient}</b> 
      - $${tx.amount.toFixed(2)} 
      <br><small>${tx.date}</small>
    `;
    transactionList.appendChild(li);
  });
}
