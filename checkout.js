const QUERY = window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function checkoutData() {
    let username = PARAMS.get("username");
    document.getElementById("greetings").innerText = `Hello, ${username}`;

    let apple = parseFloat(PARAMS.get("apple"));
    let orange = parseFloat(PARAMS.get("orange"));

    let total = apple + orange;
    document.getElementById("total").innerText = `Your total is, ${total}`;


    let balance = parseFloat(PARAMS.get("balance"));
    let result = ((balance)-(total));

    if(balance >= total) {
        output = result;
    } else {
        output = "You have less money than the total cost.";
    }
    document.getElementById("output").innerText = `Therefore total cost/change is, ${output}`;
}