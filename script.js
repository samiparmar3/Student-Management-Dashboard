class Student {
    constructor(name, marks, attendance) {
        this.id = Date.now() + Math.random();
        this.name = name;
        this.marks = Number(marks);
        this.attendance = attendance;
        this.grade = this.calculateGrade();
    }

    calculateGrade() {

        if(this.marks >= 80) return "A";

        if(this.marks >= 60) return "B";

        return "C";
    }
}

let students = [];

const nameInput = document.getElementById("name");
const marksInput = document.getElementById("marks");
const attendanceInput = document.getElementById("attendance");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");

const totalStudents = document.getElementById("totalStudents");
const avgMarks = document.getElementById("avgMarks");
const presentCount = document.getElementById("presentCount");

document.getElementById("addBtn")
.addEventListener("click", addStudent);

searchInput.addEventListener("input", renderStudents);

function addStudent(){

    const name = nameInput.value.trim();
    const marks = marksInput.value;

    if(!name || marks === ""){
        alert("Please fill all fields");
        return;
    }

    const student = new Student(
        name,
        marks,
        attendanceInput.value
    );

    students.push(student);

    nameInput.value = "";
    marksInput.value = "";

    renderStudents();
}

function deleteStudent(id){

    students = students.filter(
        student => student.id !== id
    );

    renderStudents();
}

function renderStudents(){

    const searchTerm =
        searchInput.value.toLowerCase();

    const filteredStudents =
        students.filter(student =>
            student.name
            .toLowerCase()
            .includes(searchTerm)
        );

    studentList.innerHTML =
        filteredStudents.map(student => {

            let gradeClass = "";

            if(student.grade === "A")
                gradeClass = "grade-a";

            else if(student.grade === "B")
                gradeClass = "grade-b";

            else
                gradeClass = "grade-c";

            return `
            <tr>
                <td>${student.name}</td>
                <td>${student.marks}</td>
                <td>${student.attendance}</td>
                <td class="${gradeClass}">
                    ${student.grade}
                </td>
                <td>
                    <button
                        class="delete-btn"
                        onclick="deleteStudent('${student.id}')">
                        Delete
                    </button>
                </td>
            </tr>
            `;
        }).join("");

    updateAnalytics();
}

function updateAnalytics(){

    totalStudents.textContent =
        students.length;

    const totalMarks =
        students.reduce(
            (sum, student) =>
            sum + student.marks,
            0
        );

    const average =
        students.length
        ? (totalMarks / students.length)
            .toFixed(2)
        : 0;

    avgMarks.textContent = average;

    const presentStudents =
        students.filter(
            student =>
            student.attendance === "Present"
        ).length;

    presentCount.textContent =
        presentStudents;
}

renderStudents();