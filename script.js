let balance = 0;

// Update UI
function updateBalance() {
    document.getElementById("balance").innerText = "₹" + balance;
}

// Add Money
function addMoney(amount) {
    balance += amount;
    updateBalance();
    document.getElementById("message").innerText = "";
}

// Withdraw Money
function withdrawMoney() {
    let amount = parseInt(document.getElementById("withdrawAmount").value);

    if (isNaN(amount) || amount <= 0) {
        document.getElementById("message").innerText = "Enter valid amount";
        return;
    }

    if (amount > balance) {
        document.getElementById("message").innerText = "Insufficient Balance";
    } else {
        balance -= amount;
        updateBalance();
        document.getElementById("message").innerText = "Withdrawal Successful";
    }
}