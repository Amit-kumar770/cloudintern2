const form = document.getElementById("student-form");
const studentsList = document.getElementById("students-list");


form.addEventListener("submit", async function (event) {

    event.preventDefault();

    const student = {
        student_id: Number(document.getElementById("student_id").value),
        name: document.getElementById("name").value,
        email: document.getElementById("email").value,
        phone: document.getElementById("phone").value
    };


    try {

        const response = await fetch("/students", {
            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(student)
        });


        const result = await response.json();


        if (!response.ok) {
            alert("Error: " + JSON.stringify(result));
            return;
        }


        alert("Student uploaded successfully!");

        form.reset();

        loadStudents();

    } catch (error) {

        console.error(error);

        alert("Could not connect to the server.");

    }

});


async function loadStudents() {

    try {

        const response = await fetch("/students");

        const students = await response.json();

        studentsList.innerHTML = "";


        students.forEach(function (student) {

            const li = document.createElement("li");

            li.textContent =
                "ID: " + student.student_id +
                " | Name: " + student.name +
                " | Email: " + student.email +
                " | Phone: " + student.phone;

            studentsList.appendChild(li);

        });

    } catch (error) {

        console.error("Error loading students:", error);

    }

}


loadStudents();