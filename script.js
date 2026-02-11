setTimeout(function () {
    let img = document.getElementById("profilePic");
    if (img) {
        img.style.display = "block";
    }
}, 10000);


document.addEventListener("DOMContentLoaded", function () {
    let dateSpan = document.getElementById("year");
    if (dateSpan) {
        dateSpan.innerText = new Date().getFullYear();
    }
});


function MarkToGrade() {
    let input = document.getElementById("mark-input-box").value;
    let message = document.getElementById("validation-message");
    let result = document.getElementById("grade-result");

    message.innerText = "";
    result.innerText = "";

    if (input.trim() === "") {
        message.innerText = "Please enter a value.";
        return;
    }

    let mark = parseInt(input);

    if (isNaN(mark)) {
        message.innerText = "Only numerical values are allowed.";
        return;
    }

    if (mark < 0) {
        message.innerText = "Mark cannot be negative.";
        return;
    }

    if (mark > 100) {
        message.innerText = "Mark cannot exceed 100.";
        return;
    }

    let grade;

    if (mark >= 90) grade = "A";
    else if (mark >= 80) grade = "B";
    else if (mark >= 70) grade = "C";
    else if (mark >= 60) grade = "D";
    else if (mark >= 50) grade = "E";
    else grade = "F";

    result.innerText = "Grade: " + grade;
}


let currentNameSort = true;
let currentSalarySort = true;

function displayStaff(data) {
    let table = document.getElementById("staffBody");
    if (!table) return;

    table.innerHTML = "";

    data.forEach(staff => {
        let row = `<tr>
            <td>${staff[0]}</td>
            <td>${staff[1]}</td>
            <td>${staff[2]}</td>
            <td>${staff[5]}</td>
        </tr>`;
        table.innerHTML += row;
    });
}

function sortByName() {
    dataSet.sort((a, b) => {
        return currentNameSort
            ? a[0].localeCompare(b[0])
            : b[0].localeCompare(a[0]);
    });

    currentNameSort = !currentNameSort;
    displayStaff(dataSet);
}

function sortBySalary() {
    dataSet.sort((a, b) => {
        let salaryA = parseInt(a[5].replace(/[$,]/g, ""));
        let salaryB = parseInt(b[5].replace(/[$,]/g, ""));

        return currentSalarySort
            ? salaryA - salaryB
            : salaryB - salaryA;
    });

    currentSalarySort = !currentSalarySort;
    displayStaff(dataSet);
}


function convertTemperature(type) {

    let c = document.getElementById("celsius");
    let f = document.getElementById("fahrenheit");
    let k = document.getElementById("kelvin");

    if (type === "C") {
        let val = parseFloat(c.value);
        f.value = (val * 9/5 + 32).toFixed(2);
        k.value = (val + 273.15).toFixed(2);
    }

    if (type === "F") {
        let val = parseFloat(f.value);
        let cel = (val - 32) * 5/9;
        c.value = cel.toFixed(2);
        k.value = (cel + 273.15).toFixed(2);
    }

    if (type === "K") {
        let val = parseFloat(k.value);
        let cel = val - 273.15;
        c.value = cel.toFixed(2);
        f.value = (cel * 9/5 + 32).toFixed(2);
    }
}
