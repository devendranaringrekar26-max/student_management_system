
// Get HTML elements
const studentForm = document.getElementById("studentForm");
const studentList = document.getElementById("studentList");
const searchInput = document.getElementById("search");

const totalStudents = document.getElementById("totalStudents");
const totalCourses = document.getElementById("totalCourses");

const editId = document.getElementById("editId");
const formTitle = document.getElementById("formTitle");
const submitBtn = document.getElementById("submitBtn");
const cancelBtn = document.getElementById("cancelBtn");

// Load saved students from Local Storage
let students = JSON.parse(
    localStorage.getItem("students")
) || [];

// Save student data
function saveStudents() {
    localStorage.setItem("students", JSON.stringify(students));
}

// Display students on the page
function displayStudents(studentArray = students) {

    studentList.innerHTML = "";

    document.getElementById("emptyMessage").hidden =
        studentArray.length !== 0;

    studentArray.forEach(function(student) {

        const row = document.createElement("tr");

        const values = [
            student.id,
            student.name,
            student.email,
            student.phone,
            student.course
        ];

        values.forEach(function(value) {
            const cell = document.createElement("td");
            cell.textContent = value;
            row.appendChild(cell);
        });

        // Create action buttons
        const actionCell = document.createElement("td");

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "edit-btn";

        editButton.addEventListener("click", function() {
            editStudent(student.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteStudent(student.id);
        });

        actionCell.appendChild(editButton);
        actionCell.appendChild(deleteButton);

        row.appendChild(actionCell);

        studentList.appendChild(row);
    });

    updateDashboard();
}

// Update dashboard numbers
function updateDashboard() {

    totalStudents.textContent = students.length;

    const courses = new Set(
        students.map(student => student.course)
    );

    totalCourses.textContent = courses.size;
}

// Add or update student
studentForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const course = document.getElementById("course").value;

    if (!name || !email || !phone || !course) {
        alert("Please fill all fields.");
        return;
    }

    if (!/^[0-9]{10}$/.test(phone)) {
        alert("Please enter a valid 10-digit phone number.");
        return;
    }

    if (editId.value) {

        // Update existing student
        const student = students.find(
            student => student.id === Number(editId.value)
        );

        if (student) {
            student.name = name;
            student.email = email;
            student.phone = phone;
            student.course = course;
        }

        alert("Student updated successfully!");

    } else {

        // Add new student
        const newStudent = {
            id: Date.now(),
            name: name,
            email: email,
            phone: phone,
            course: course
        };

        students.push(newStudent);

        alert("Student added successfully!");
    }

    saveStudents();
    displayStudents();
    resetForm();
});

// Edit student
function editStudent(id) {

    const student = students.find(
        student => student.id === id
    );

    if (!student) return;

    document.getElementById("name").value = student.name;
    document.getElementById("email").value = student.email;
    document.getElementById("phone").value = student.phone;
    document.getElementById("course").value = student.course;

    editId.value = student.id;

    formTitle.textContent = "Edit Student";
    submitBtn.textContent = "Update Student";
    cancelBtn.hidden = false;

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

// Delete student
function deleteStudent(id) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this student?"
    );

    if (!confirmDelete) return;

    students = students.filter(
        student => student.id !== id
    );

    saveStudents();
    displayStudents();

    if (Number(editId.value) === id) {
        resetForm();
    }
}

// Reset form
function resetForm() {

    studentForm.reset();

    editId.value = "";

    formTitle.textContent = "Add New Student";
    submitBtn.textContent = "Add Student";
    cancelBtn.hidden = true;
}

// Cancel editing
cancelBtn.addEventListener("click", resetForm);

// Search students
searchInput.addEventListener("input", function() {

    const searchText = searchInput.value.toLowerCase();

    const filteredStudents = students.filter(function(student) {

        return (
            student.name.toLowerCase().includes(searchText) ||
            student.email.toLowerCase().includes(searchText) ||
            student.course.toLowerCase().includes(searchText)
        );

    });

    displayStudents(filteredStudents);
});

// Show saved students when page opens
displayStudents();
