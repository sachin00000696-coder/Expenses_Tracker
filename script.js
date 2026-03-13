let expenses = [];
let editIndex = -1;

function addExpense(){

let name = document.getElementById("name").value;
let amount = document.getElementById("amount").value;
let category = document.getElementById("category").value;

let expense = {
name:name,
amount:Number(amount),
category:category
};

expenses.push(expense);

display();

clearInputs();
}

function display(){

let list = document.getElementById("list");
list.innerHTML="";

let total = 0;

expenses.forEach((e,index)=>{

total += e.amount;

let li = document.createElement("li");

li.innerHTML =
e.name + " - ₹" + e.amount + " (" + e.category + ") " +
"<button onclick='editExpense("+index+")'>Edit</button> " +
"<button onclick='deleteExpense("+index+")'>Delete</button>";

list.appendChild(li);

});

document.getElementById("total").innerText = total;

}

function deleteExpense(index){

expenses.splice(index,1);

display();

}

function editExpense(index){

let exp = expenses[index];

document.getElementById("name").value = exp.name;
document.getElementById("amount").value = exp.amount;
document.getElementById("category").value = exp.category;

editIndex = index;

}

function updateExpense(){

if(editIndex === -1) return;

expenses[editIndex].name =
document.getElementById("name").value;

expenses[editIndex].amount =
Number(document.getElementById("amount").value);

expenses[editIndex].category =
document.getElementById("category").value;

editIndex = -1;

display();

clearInputs();
}

function clearInputs(){

document.getElementById("name").value="";
document.getElementById("amount").value="";

}