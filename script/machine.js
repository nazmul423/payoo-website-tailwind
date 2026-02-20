console.log("Machine Added");

// Machine id > Input Value

function getValueFromInput(id) {
    const input = document.getElementById(id);
    const value = input.value;
    console.log(id, value);
    return value;
}

function getBalance() {
    const balanceElement = document.getElementById("balance");
    const balance = balanceElement.innerText;
    console.log("current balance", Number(balance));
    return Number(balance);
}


// Machine Value > Set Balance

function setBalance(value) {
    const balanceElement = document.getElementById("balance");
    balanceElement.innerText = value;
}

// Machine ID > Hide All > Show ID

function showOnly(id) {
    const addmoney = document.getElementById("add-money");
    const cashout = document.getElementById("cashout");
    const transfermoney = document.getElementById("transfer-money");
    const getbonus = document.getElementById("get-bonus");
    const paybill = document.getElementById("pay-bill");
    const history = document.getElementById("history");
    // console.log('add Money- ${addmoney}, Cashout- ${cashout}');
    // console.log(`add Money- ${addmoney}, Cashout- ${cashout}`);
    // Hide All

    addmoney.classList.add("hidden");
    cashout.classList.add("hidden");
    transfermoney.classList.add("hidden");
    getbonus.classList.add("hidden");
    paybill.classList.add("hidden");
    history.classList.add("hidden");

    // id oala element show koro
    const selected = document.getElementById(id);
    selected.classList.remove("hidden");

}
