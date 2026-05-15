// let expeName = document.querySelector(".expeNameInp");
// let expeAmount = document.querySelector(".expeAmountInp");
// let expeCategories = document.querySelector(".categories");
// let expeDate = document.querySelector(".expeDateInp");
// let addBtn = document.querySelector(".addBtn");
// let delBtn = document.querySelector(".delBtn");
// let tableBody = document.querySelector(".tableBody")


class Expense{
    constructor(){
        this.addBtn = document.querySelector(".addBtn");
        this.tableBody = document.querySelector(".tableBody");
        // Input Fields
        this.nameInput = document.querySelector(".expeNameInp");
        this.amountInput = document.querySelector(".expeAmountInp");
        this.categroryInput = document.querySelector(".categories");
        this.dateInput = document.querySelector(".expeDateInp");

        // local Storage se data lena ya khli array rakhna

        this.expenseArr = JSON.parse(localStorage.getItem('expenses'))||[];
        // app start hote hi data show karwana
        this.showData();
        this.init();
    }
    init(){
        // add Button par event listener
        this.addBtn.addEventListener('click', () => this.addExpense())
            // new expense add karne wala function
        };
        addExpense(){
                const newExpense = {
                    id: Date.now(), // unique id delete karne ke liye
                    name: this.nameInput.value,
                    amount: this.amountInput.value,
                    categrory: this.categroryInput.value,
                    date: this.dateInput.value
                };
                if(newExpense.name && newExpense.amount){
                    this.expenseArr.push(newExpense);
                    this.saveToStorage();
                    this.showData();
                    this.clearInputs();
                }else {
                    alert("Please fill fields!");
                }
            }
            // Data ko local storage me save karna

            saveToStorage(){
                localStorage.setItem('expenses', JSON.stringify(this.expenseArr));
            }
            // table me data dikhane ka function

            showData(){
                this.tableBody.innerHTML = "";
                this.expenseArr.forEach((item) => {
                    const row = document.createElement('tr');
                    row.innerHTML = `
                        <td>${item.name}</td>
                        <td>${item.amount}</td>
                        <td>${item.category}</td>
                        <td>${item.date}</td>
                        <td><button class = "del-btn" onclick = "app.deleteExpense(${item.id})">Delete</button></td>
                    `;
                    this.tableBody.appendChild(row);
                });
            }
            // Expense delete karne ka function
            deleteExpense(id){

                this.expenseArr = this.expenseArr.filter(expense => expense.id !== id);
                this.saveToStorage();
                this.showData();
            }
            clearInputs(){
                this.nameInput.value = "";
                this.amountInput.value = "";
                this.dateInput.value = "";
            }
        }
    // expenseArr = [];
    // getExpense(){
    //     addBtn.addEventListener("click", () =>{
    //         let expenseObj = {
    //             name: expeName.value,
    //             amount: expeAmount.value,
    //             category: expeCategories.value,
    //             date: expeDate.value
    //         };
    //         this.expenseArr.push(expenseObj);
    //         console.log(this.expenseArr);
    //         this.showData();
    //     });
    // }
    // showData(){
    //     tableBody.innerHTML = "";
    //     this.expenseArr.forEach((item, index) =>{
    //         tableBody.innerHTML +=
    //         `<tr>
    //             <td>${item.name}</td>
    //             <td>${item.amount}</td>
    //             <td>${item.category}</td>
    //             <td>${item.date}</td>
    //             <td><button class= "detete-btn" data-index = "${index}">Delete</button></td>
    //         </tr>
    //         `;
    //         console.log(tableBody);
    //     });
    //     this.setupDeleteListeners();
    // }
    // setupDeleteListeners(){
    //     const deleleButtons = document.querySelectorAll(".delete-btn");
    //     deleleButtons.forEach(btn =>){
    //         btn.onclick = (e) => {
    //             const index = e.target.getAttribute('data-index');
    //             this.expenseArr.sp

    //         }
    //     }

    // }
    // deleteExpense(){
    //     delBtn.addEventListener("click", ()=>{
    //         for(let i=0; i < this.expenseArr.length; i++){
    //             if(this.expenseArr[i].name == this.tableBodyinnerText){
    //                 this.tableBody.innerHTML = "";
    //             }
    //         }
    //         deleteExpense();
    //     });
    // }


let app = new Expense();
app.init();


