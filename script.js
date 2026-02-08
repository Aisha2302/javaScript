// Array to store students
let students = [];

// Select elements
const form = document.getElementById("gradeForm");
const nameInput = document.getElementById("name");
const idInput = document.getElementById("studentId");
const scoreInput = document.getElementById("score");
const message = document.getElementById("message");
const tableBody = document.getElementById("tableBody");

// Function to calculate grade
function getGrade(score) {
  if (score >= 90) {
    return "A";
  } else if (score >= 80) {
    return "B";
  } else if (score >= 70) {
    return "C";
  } else if (score >= 60) {
    return "D";
  } else {
    return "F";
  }
}

// Function to display students
function displayStudents() {
  tableBody.innerHTML = "";

  for (let i = 0; i < students.length; i++) {
    let student = students[i];

    let row = `
      <tr>
        <td>${i + 1}</td>
        <td>${student.name}</td>
        <td>${student.id}</td>
        <td>${student.score}</td>
        <td>${student.grade}</td>
        <td>${student.status}</td>
      </tr>
    `;

    tableBody.innerHTML += row;
  }
}

// Event: form submit
form.addEventListener("submit", function (e) {
  e.preventDefault();

  let name = nameInput.value;
  let id = idInput.value;
  let score = Number(scoreInput.value);

  // Validation
  if (name === "" || id === "" || score === "") {
    message.textContent = "Please fill all fields!";
    message.style.color = "red";
    return;
  }

  if (score < 0 || score > 100) {
    message.textContent = "Score must be between 0 and 100!";
    message.style.color = "red";
    return;
  }

  let grade = getGrade(score);
  let status = grade === "F" ? "Fail" : "Pass";

  // Create object
  let student = {
    name: name,
    id: id,
    score: score,
    grade: grade,
    status: status
  };

  students.push(student);

  message.textContent = "Student added successfully!";
  message.style.color = "green";

  displayStudents();

  // Clear inputs
  nameInput.value = "";
  idInput.value = "";
  scoreInput.value = "";
});
