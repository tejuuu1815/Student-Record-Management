const mongoose = require("mongoose");
const express = require("express");

const app = express();

app.get("/", (req, res) => {
    res.send("Student Record Management System is Running!");
});

const PORT = 5000;

mongoose.connect("mongodb://127.0.0.1:27017/studentDB")
.then(() => {
    console.log("MongoDB connected successfully");
})
.catch((err) => {
    console.log("MongoDB connection error:", err);
});
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});
app.put("/students/:id", async (req, res) => {
    try {
        const updatedStudent = await Student.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );
        res.json(updatedStudent);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});
function updateStudent(id) {
    const updatedData = {
        name: document.getElementById("name").value,
        rollNo: document.getElementById("rollNo").value,
        department: document.getElementById("department").value,
        email: document.getElementById("email").value
    };

    fetch(`http://localhost:5000/students/${id}`, {
        method: "PUT",
        headers: {
            "Content-Type": "application/json"
        },
        body: JSON.stringify(updatedData)
    })
    .then(response => response.json())
    .then(() => {
        alert("Student updated successfully");
        getStudents();
    });
}
function deleteStudent(id) {
    fetch(`http://localhost:5000/students/${id}`, {
        method: "DELETE"
    })
    .then(response => response.json())
    .then(data => {
        alert("Student deleted successfully");
        getStudents(); // Refresh the table
    })
    .catch(error => {
        console.log("Error deleting student:", error);
    });
}

function displayStudents(students) {
    let table = "";

    students.forEach(student => {
        table += `
            <tr>
                <td>${student.name}</td>
                <td>${student.rollNo}</td>
                <td>${student.department}</td>
                <td>${student.email}</td>
                <td>
                    <button onclick="deleteStudent('${student._id}')">
                        Delete
                    </button>
                </td>
            </tr>
        `;
    });

    document.getElementById("studentTable").innerHTML = table;
}
app.delete("/students/:id", async (req, res) => {
    try {
        await Student.findByIdAndDelete(req.params.id);
        res.json({ message: "Student deleted" });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});