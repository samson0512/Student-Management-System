const API_BASE = "http://localhost:8080/api";
let students = [], isEditing = false, editingId = null;

window.onload = function() {
    loadStudentsFromAPI();
};

document.getElementById('student-form').onsubmit = function(e) {
    e.preventDefault();
    if (isEditing) {
        updateStudentOnAPI(editingId);
    } else {
        addStudentToAPI();
    }
};

function loadStudentsFromAPI() {
    fetch(API_BASE + "/students")
        .then(res => res.json())
        .then(data => {
            students = data;
            displayStudents();
            updateStats();
        })
        .catch(() => alert("⚠️ Could not load students"));
}

function addStudentToAPI() {
    let student = collectFormData();
    fetch(API_BASE + "/create/student", {
        method: "POST",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(student)
    })
    .then(res => res.json())
    .then(saved => {
        students.push(saved);
        clearForm();
        displayStudents();
        updateStats();
    })
    .catch(() => alert("⚠️ Could not save student"));
}

function updateStudentOnAPI(id) {
    let student = collectFormData();
    fetch(API_BASE + "/student/" + id, {
        method: "PUT",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(student)
    })
    .then(res => res.json())
    .then(updated => {
        students = students.map(s => s.id === id ? updated : s);
        clearForm();
        displayStudents();
    })
    .catch(() => alert("⚠️ Could not update student"));
}

// delete
function deleteStudentFromAPI(id) {
    if (!confirm("Are you sure?")) return;
    let student = students.find(s => s.id === id);
    fetch(API_BASE + "/delete/student", {
        method: "DELETE",
        headers: {"Content-Type": "application/json"},
        body: JSON.stringify(student)
    })
    .then(() => {
        students = students.filter(s => s.id !== id);
        displayStudents();
    })
    .catch(() => alert("⚠️ Could not delete student"));
}

function collectFormData() {
    return {
        id: document.getElementById("student-id").value || null,
        firstName: document.getElementById("first-name").value,
        lastName: document.getElementById("last-name").value,
        email: document.getElementById("email").value,
        course: document.getElementById("course").value,
        year: document.getElementById("year").value,
        phone: document.getElementById("phone").value
    };
}

function displayStudents() {
    let tbody = document.getElementById("students-list");
    tbody.innerHTML = "";
    students.forEach(s => {
        let row = tbody.insertRow();
        row.innerHTML = `
            <td>${s.id}</td>
            <td>${s.firstName} ${s.lastName}</td>
            <td>${s.email}</td>
            <td>${s.course}</td>
            <td>Year ${s.year}</td>
            <td>${s.phone}</td>
            <td>
                <button onclick="editStudent(${s.id})" class="btn-edit">Edit</button>
                <button onclick="deleteStudentFromAPI(${s.id})" class="btn-delete">Delete</button>
            </td>
        `;
    });
}

function editStudent(id) {
    let s = students.find(st => st.id === id);
    if (!s) return;
    document.getElementById("student-id").value = s.id;
    document.getElementById("first-name").value = s.firstName;
    document.getElementById("last-name").value = s.lastName;
    document.getElementById("email").value = s.email;
    document.getElementById("course").value = s.course;
    document.getElementById("year").value = s.year;
    document.getElementById("phone").value = s.phone;
    isEditing = true; editingId = id;
}

function clearForm() {
    document.getElementById("student-form").reset();
    isEditing = false; editingId = null;
}

//Total Students and Total Courses
function updateStats() {
    // Total number of students
    document.getElementById("total-students").textContent = students.length;

    // Count unique courses
    let uniqueCourses = [...new Set(students.map(s => s.course))];
    document.getElementById("total-courses").textContent = uniqueCourses.length;
}