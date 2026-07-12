const form = document.querySelector("form");
const table = document.querySelector("table");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const inputs = document.querySelectorAll("input");

    const name = inputs[0].value;
    const roll = inputs[1].value;
    const department = inputs[2].value;
    const age = inputs[3].value;

    const row = table.insertRow();

    row.insertCell(0).innerText = name;
    row.insertCell(1).innerText = roll;
    row.insertCell(2).innerText = department;
    row.insertCell(3).innerText = age;

    form.reset();
});