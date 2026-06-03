const balance = document.getElementById("balance")
const money_plus = document.getElementById("money-plus")
const  money_minus= document.getElementById("money-minus")
const  list= document.getElementById("list")
const  form= document.getElementById("form")
const  text= document.getElementById("text")
const  amount= document.getElementById("amount")

const localStorageTransaction = JSON.parse( localStorage.getItem('transactions'))

let transactions = localStorage.getItem('transactions') !== null ? localStorageTransaction : [];
// Add Transaction
function addTransaction(e){
    e.preventDefault();

    if(text.value.trim() == '' || amount.value.trim() == ''){
        alert("Please add a expense and amount")
    }else{
        const transaction = {
            id : generateId(), text : text.value , amount : +amount.value
        };
    
    transactions.push(transaction);
    addTransactionToDOM(transaction);
    updateLocalStorage()
    updateValues()
    text.value = ""
    amount.value = ""

}
}
//  Add Transaction to the Dom 
function addTransactionToDOM(transaction){
    // Get the sign plus or minus
    const sign =  transaction.amount < 0 ? "-" : "+"
    const item = document.createElement('li')

    // Add Classes based on the value 
    item.classList.add(transaction.amount <0  ? "minus" : "plus")
    item.innerHTML = `${transaction.text} <span>${Math.abs(transaction.amount)} </span>
    <button class"delete-btn" onclick="removeTransaction(${transaction.id})">x</button>`;
    list.appendChild(item)
}
//  update the balance  income and expenses
function updateValues(){
    const amounts = transactions.map((transaction) => transaction.amount)
    const total = amounts.reduce((acc,item) => (acc += item ), 0 ).toFixed(2);
    const income = amounts
                .filter((item)=> item > 0 )
                .reduce((acc,item) => (acc += item) , 0)
                .toFixed(2);
        const expense = (
            amounts
                .filter((item)=> item < 0 )
                .reduce((acc,item) => (acc += item),0) * -1
        ).toFixed(2)

        balance.innerText = `${total}`
        money_plus.innerText = `$${income}`
        money_minus.innerText =`$${expense}`
    }

//  Remove the transactions by ID
function removeTransaction(id){
    transactions = transactions.filter((transaction)=> transaction.id !== id)
    updateLocalStorage()
    init()
}
//  Update the Local Storage 
function updateLocalStorage(){
    localStorage.setItem('transactions', JSON.stringify(transactions))
}

// Initialize the App
function init(){
    list.innerHTML = '';
    transactions.forEach(addTransactionToDOM)
    updateValues();
}
init()





//  Generate a Random ID
function generateId(){
    return Math.floor(Math.random() * 100000000)
}
form.addEventListener("submit", addTransaction)