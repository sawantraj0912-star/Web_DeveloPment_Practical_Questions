
// Function to calculate student marks
function calculateResult() {

    let name = document.getElementById("name").value.trim();

    let marks = document.querySelectorAll(".marks");

    let total = 0;

    let error = document.getElementById("error");

    let result = document.getElementById("result");

    error.innerHTML = "";
    result.innerHTML = "";

    // Validate student name
    if (name === "") {
        error.innerHTML = "Please enter student name!";
        return;
    }

    // Validate marks and calculate total
    for (let i = 0; i < marks.length; i++) {

        let value = marks[i].value;

        if (value === "" || Number(value) < 0 ||
            Number(value) > 100) {

            error.innerHTML =
                "Enter marks between 0 and 100!";

            return;
        }

        total += Number(value);
    }

    // Calculate percentage
    let percentage = total / 5;

    // Assign grade
    let grade;

    if (percentage >= 90) {
        grade = "A+";
    }
    else if (percentage >= 80) {
        grade = "A";
    }
    else if (percentage >= 70) {
        grade = "B";
    }
    else if (percentage >= 60) {
        grade = "C";
    }
    else if (percentage >= 40) {
        grade = "D";
    }
    else {
        grade = "Fail";
    }

    // Display result using DOM
    result.innerHTML =
        "<h3>Student Result</h3>" +
        "<p>Student Name: " + name + "</p>" +
        "<p>Total Marks: " + total + " / 500</p>" +
        "<p>Percentage: " + percentage.toFixed(2) + "%</p>" +
        "<p>Grade: " + grade + "</p>";
}

// Add event listener to Calculate button
document.getElementById("calculate")
    .addEventListener("click", calculateResult);
