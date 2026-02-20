
document.getElementById("cashout-btn").addEventListener("click", function () {
    //  get the agent number & validate
    const cashoutNumber = getValueFromInput("cashout-number");
    // console.log(cashoutNumber);
    if (cashoutNumber.length != 11) {
        alert("invalid Number");
        return;
    }

    // get the amount
    const cashoutAmount = getValueFromInput("cashout-amount");
    // console.log(cashoutAmount);

    //get the balance
    const currentBalance = getBalance();

    // balance calculate
    const newBalance = currentBalance - Number(cashoutAmount);
    console.log(newBalance);

    if (newBalance < 0) {
        alert("Invalid Amount");
        return;
    }

    const pin = getValueFromInput("cashout-pin");
    if (pin === "1234") {
        alert("Cashout-Successful");
        setBalance(newBalance);

                // 1-history-container ke dhore niye asbo
        const history = document.getElementById("history-container");

        // 2-New Div
        const newHistory = document.createElement("div");

        // 3-New Div inner HTML add korbo
        newHistory.innerHTML = `
    <div class="transaction-card p-5 bg-base-100">
        Cashout ${cashoutAmount} TAKA Success to ${bankAccount}, at ${new Date()}
    </div>
`;

        setBalance(newBalance);


        // 4- histoy container e new div 

        history.append(newHistory);
    }
    else {
        alert("invalid pin");
        return;
    }

});





// document.getElementById("cashout-btn").addEventListener("click", function () {
//     //  get the agent number & validate
//     const cashoutNumberInput = document.getElementById("cashout-number");
//     const cashoutNumber = cashoutNumberInput.value;
//     console.log(cashoutNumber);
//     if(cashoutNumber.length !==11){
//         alert("Invalid Number");
//         return;
//     }

//     //  get the amount, validate, convert to number
//    const  cashoutAmountInput = document.getElementById("cashout-amount");
//    const cashoutAmount = cashoutAmountInput.value;
//    console.log(cashoutAmount);

//     //  get the Current Balance, validate, convert to number

//     const balanceElement = document.getElementById("balance");
//     const balance = balanceElement.innerText;
//     console.log(balance);

//     // Clculate new Balance
//     const newBalance = Number(balance) - Number(cashoutAmount);
//     console.log("new balance", newBalance);


//     if(newBalance < 0){
//         alert("Invalid Amount");
//         return;
//     }

//     const cashoutPinInput = document.getElementById("cashout-pin");
//     const pin = cashoutPinInput.value;

//     // Get the Pin and verify
//     if(pin=== "1234"){
//     // true :: show an alert > set Balance
//     alert("Cashout Success");
//     console.log("new balance", newBalance);
//     balanceElement.innerText=newBalance;
//     }
//     else{
//         // true :: show an error > return
//         alert("invalid pin");
//         return;
//     }

// })