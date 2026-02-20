document.getElementById("add-money-btn").addEventListener("click", function () {
    // 1- bank account get
    const bankAccount = getValueFromInput("add-money-bank");
    if (bankAccount == "Select a Bank") {
        alert("Please select a bank");
        return;
    }

    // 2- get bank Account Number
    const accno = getValueFromInput("add-money-number");
    if (accno.length != 11) {
        alert("invalid acc no");
        return;
    }

    // 3- get amount
    const amount = getValueFromInput("add-money-amount");
    const newBalance = getBalance() + Number(amount);
    console.log(newBalance);

    const pin = getValueFromInput("add-money-pin");
    if (pin == "1234") {
        // alert('Add Money Success from ${bankAccount} at ${new Date()}');
        alert(`Add Money Success from ${bankAccount} at ${new Date()}`);

        setBalance(newBalance);
        // 1-history-container ke dhore niye asbo
        const history = document.getElementById("history-container");

        // 2-New Div
        const newHistory = document.createElement("div");

        // 3-New Div inner HTML add korbo
        newHistory.innerHTML = `
    <div class="transaction-card p-5 bg-base-100">
        Add Money Success from ${bankAccount}, ${accno} at ${new Date()}
    </div>
`;

        setBalance(newBalance);


        // 4- histoy container e new div 

        history.append(newHistory);
    }
    else {
        alert("Invalid Pin");
        return;
    }
});