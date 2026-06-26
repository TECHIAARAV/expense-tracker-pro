document.addEventListener('DOMContentLoaded', function () {
    let addbtn = document.querySelector('.addbtn');
    let expensename = document.querySelector('.expensename');
    let amount = document.querySelector('.amount');
    let category = document.querySelector('.category');
    let date = new Date();
    let tablebody = document.querySelector('.tablebody')
    let expenses = []
    let total = document.querySelector(".total")
    let high = document.querySelector(".high")
    let numberoftransactions = document.querySelector(".numberoftransactions")
    let filterexpense = document.querySelector('.filtere')
    let category1 = document.querySelector(".category1")
    let removebtn = document.querySelector(".removebtn")
    let chart;


    expense = {}



    addbtn.addEventListener('click', function () {
        expense = {
            date: date.toLocaleDateString(),
            expensename: expensename.value,
            amount: amount.value,
            category: category.value,
        }

        expenses.push(expense)
        console.log(expenses);
        tablebody.innerHTML = ``
        expenses.forEach((expense, index) => {
            tablebody.innerHTML += `
            </tr>
            <td>${expense.date}</td>
            <td>${expense.expensename}</td>
            <td>${expense.category}</td>
            <td>${expense.amount}</td>
            <td>
             <button class="removebtn" data-index="${index}">🗑️</button>
            </td>
            </tr>
            
            `})
        let t = 0;
        let highest = 0;
        let count = 1;
        expenses.forEach((expense) => {
            t += Number(expense.amount);
            if (expense.amount >= highest) {
                highest = Number(expense.amount);


            }
            count += 1;


        })
        total.textContent = "$" + t;
        high.textContent = "$" + highest;
        numberoftransactions.textContent = (count - 1) + "   monthly";
        let a;
        let arr = []
        let Food = 0;
        let Transport = 0;
        let Utilities = 0;
        let Entertainment = 0;
        expenses.forEach((expense) => {
            if (expense.category === 'Food and Drinks') { Food += Number(expense.amount) }
            if (expense.category === 'Utilities') { Utilities += Number(expense.amount) }
            if (expense.category === 'Transport') { Transport += Number(expense.amount) }
            if (expense.category === 'Entertainment') { Entertainment += Number(expense.amount) }

        })
        console.log(Food)

        chartdraw(expense)












    })

    filterexpense.addEventListener('input', function () {
        a = expenses.filter((expense, index) => {
            if (expense.expensename
                .toLowerCase()
                .includes(filterexpense.value.toLowerCase())) {
                return true;
            }
            else if (filterexpense.value == expense.amount) {
                return true;
            }
            else if (expense.category
                .toLowerCase()
                .includes(filterexpense.value.toLowerCase())) {
                return true;
            }
            else if (filterexpense.value == expense.date) {
                return true;
            }
            else {
                return false;
            }
        })
        console.log(a)
        tablebody.innerHTML = ``;
        a.forEach((expense, index) => {
            tablebody.innerHTML += `
    <tr>
        <td>${expense.date}</td>
        <td>${expense.expensename}</td>
        <td>${expense.category}</td>
        <td>${expense.amount}</td>
        <td><button class="removebtn" data-index="${index}">🗑️</button></td>
    </tr>
    `
        });








    })
    category1.addEventListener('click', function () {
        a = expenses.filter((expense, index) => {
            if (expense.category.toLowerCase()
                .includes(category1.value.toLowerCase())) {
                return true;
            }
            else {



            }
        })
        console.log(a)
        tablebody.innerHTML = ``;
        a.forEach((expense, index) => {
            tablebody.innerHTML += `
    <tr>
        <td>${expense.date}</td>
        <td>${expense.expensename}</td>
        <td>${expense.category}</td>
        <td>${expense.amount}</td>
        <td><button class="removebtn" data-index="${index}">🗑️</button></td>
    </tr>
    `
        });








    })
    function rendertable() {
        tablebody.innerHTML = ``
        expenses.forEach((expense) => {
            tablebody.innerHTML += `
            </tr>
            <td>${expense.date}</td>
            <td>${expense.expensename}</td>
            <td>${expense.category}</td>
            <td>${expense.amount}</td>
            <td>
             <button class="removebtn">🗑️</button>
            </td>
            </tr>

            `})
        chartdraw()


    }
    tablebody.addEventListener("click", function (e) {

        if (e.target.classList.contains("removebtn")) {

            let index = e.target.dataset.index;

            expenses.splice(index, 1);

            console.log(expenses);
        }
        rendertable()
    });
    function chartdraw() {
        let Food = 0;
        let Transport = 0;
        let Utilities = 0;
        let Entertainment = 0;
        expenses.forEach((expense) => {
            if (expense.category === 'Food and Drinks') { Food += Number(expense.amount) }
            if (expense.category === 'Utilities') { Utilities += Number(expense.amount) }
            if (expense.category === 'Transport') { Transport += Number(expense.amount) }
            if (expense.category === 'Entertainment') { Entertainment += Number(expense.amount) }

        })
        let ctx = document.querySelector('#expenseChart')
        if (chart) {
            chart.destroy()
        }
        chart = new Chart(ctx, {
            type: 'bar',
            data: {
                labels: ['Food', 'Transport', 'Entertainment', 'Utilities'],
                datasets: [{
                    data: [Food, Transport, Entertainment, Utilities]
                }]
            },
            options: {
                plugins: {
                    title: {
                        display: true,
                        text: 'expenses'
                    }
                }
            }
        });
    }














})

