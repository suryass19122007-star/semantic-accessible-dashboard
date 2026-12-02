
const form = document.getElementById("employeeForm");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const name = document.getElementById("empName").value;
    const email = document.getElementById("empEmail").value;
    const dept = document.getElementById("empDept").value;

    const table = document.getElementById("employeeTableBody");

    const row = table.insertRow();

    row.insertCell(0).textContent = 100 + table.rows.length;
    row.insertCell(1).textContent = name;
    row.insertCell(2).textContent = dept;

    alert("Employee Registered Successfully!");

    form.reset();
});

const modal = document.getElementById("myModal");

const openBtn = document.getElementById("openModal");
const closeBtn = document.getElementById("closeModal");

openBtn.addEventListener("click", function() {
    modal.showModal();
});

closeBtn.addEventListener("click", function() {
    modal.close();
    openBtn.focus();
});
