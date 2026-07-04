let food = 0;
let travel = 0;
let shopping = 0;
let bills = 0;

const ctx = document.getElementById("expenseChart");

const expenseChart = new Chart(ctx,{
    type:"pie",
    data:{
        labels:["Food","Travel","Shopping","Bills"],
        datasets:[{
            data:[0,0,0,0],
             backgroundColor:[
                "#FF6384",
                "#36A2EB",
                "#FFCE56",
                "#4BC0C0"
            ]
        }]
    }
});
let transactions=[];
const balanceC1=document.getElementById("balance");
const incomeC1=document.getElementById("income");
const expenseC1=document.getElementById("expense");
let income=0;
let balance=0;
let expense=0;
const form=document.getElementById("transactions");
const transactionList=document.getElementById("transaction-list");
form.addEventListener("submit",addTransaction);
function addTransaction(e){
e.preventDefault();
const description=document.getElementById("description").value;
const amount=Number(document.getElementById("amount").value);
const category=document.getElementById("category").value;
const type=document.getElementById("type").value;
const date=document.getElementById("date").value;

console.log(description);
console.log(amount);
console.log(category);
console.log(type);
console.log(date);

const transaction={
    description,
    amount,
    category,
    type,
    date
};
transactions.push(transaction);
if(type==="income"){
    income=income+amount;    
}
else{
    expense=expense+amount;
}
balance=income-expense;
balanceC1.textContent=balance;
incomeC1.textContent=income;
expenseC1.textContent=expense;
const li=document.createElement("li");
li.innerHTML=`
<span>${description}</span>
<span>${amount}</span>
<span>${category}</span>
<span>${type}</span>
<span>${date}</span>
`;
transactionList.appendChild(li);
form.reset();
if(type==="expense"){

    if(category==="food"){
        food += amount;
    }
    if(category==="travel"){
        travel += amount;
    }
    if(category==="shopping"){
        shopping += amount;
    }
    if(category==="bills"){
        bills += amount;
    }
}
expenseChart.data.datasets[0].data = [
    food,
    travel,
    shopping,
    bills
];
expenseChart.update();
console.log(transactions);
}