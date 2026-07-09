function checkEligibility() {

    let name = document.getElementById("name").value;
    let department = document.getElementById("department").value;
    let qualification = document.getElementById("qualification").value;
    let percentage = Number(document.getElementById("percentage").value);

    if (name === "" || department === "" || qualification === "" || percentage === 0) {
        alert("Please fill all details!");
        return;
    }

    let status = "";
    let grade = "";
    let color = "";

    if (percentage >= 80) {
        status = "✅ Eligible";
        grade = "Excellent";
        color = "green";
    }
    else if (percentage >= 60) {
        status = "✅ Eligible";
        grade = "Good";
        color = "green";
    }
    else if (percentage >= 40) {
        status = "⚠️ Average";
        grade = "Average";
        color = "orange";
    }
    else {
        status = "❌ Not Eligible";
        grade = "Needs Improvement";
        color = "red";
    }

    // Result

    document.getElementById("result").innerHTML = `
        <h2 style="color:${color}">${status}</h2>

        <p><b>Name:</b> ${name}</p>

        <p><b>Department:</b> ${department}</p>

        <p><b>Qualification:</b> ${qualification}</p>

        <p><b>Percentage:</b> ${percentage}%</p>

        <p><b>Grade:</b> ${grade}</p>
    `;

    // Circle

    document.getElementById("number").innerHTML = percentage + "%";

    let circle = document.getElementById("circle");

    const radius = 85;
    const circumference = 2 * Math.PI * radius;

    circle.style.strokeDasharray = circumference;

    let offset = circumference - (percentage / 100) * circumference;

    circle.style.strokeDashoffset = offset;

    // Save History

    saveHistory(name, department, qualification, percentage, status);
}



// SAVE HISTORY

function saveHistory(name, department, qualification, percentage, status) {

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.push({
        name,
        department,
        qualification,
        percentage,
        status
    });

    localStorage.setItem("history", JSON.stringify(history));

    showHistory();
}



// SHOW HISTORY

function showHistory() {

    let table = document.getElementById("historyTable");

    if (!table) return;

    let history = JSON.parse(localStorage.getItem("history")) || [];

    table.innerHTML = "";

    if (history.length === 0) {

        table.innerHTML = `
        <tr>
            <td colspan="6">No Records Found</td>
        </tr>
        `;

        return;
    }

    history.forEach((student, index) => {

        table.innerHTML += `

        <tr>

        <td>${student.name}</td>

        <td>${student.department}</td>

        <td>${student.qualification}</td>

        <td>${student.percentage}%</td>

        <td>${student.status}</td>

        <td>

        <i class="fa-solid fa-pen-to-square edit-icon"
        onclick="editHistory(${index})"></i>

        <i class="fa-solid fa-trash delete-icon"
        onclick="deleteHistory(${index})"></i>

        </td>

        </tr>

        `;

    });

}



// DELETE HISTORY

function deleteHistory(index) {

    let history = JSON.parse(localStorage.getItem("history")) || [];

    history.splice(index, 1);

    localStorage.setItem("history", JSON.stringify(history));

    showHistory();

}



// EDIT HISTORY

function editHistory(index) {

    let history = JSON.parse(localStorage.getItem("history")) || [];

    let student = history[index];

    document.getElementById("name").value = student.name;
    document.getElementById("department").value = student.department;
    document.getElementById("qualification").value = student.qualification;
    document.getElementById("percentage").value = student.percentage;

    history.splice(index, 1);

    localStorage.setItem("history", JSON.stringify(history));

    showHistory();

}



// PAGE LOAD

window.onload = function () {

    showHistory();

};