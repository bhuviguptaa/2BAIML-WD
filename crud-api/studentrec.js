const express = require('express');
const app = express();
app.use(express.json());
let students = [
    { id: 1, name: 'Bhuvi', branch: 'CSE AIML', semester: 3 },
    { id: 2, name: 'Raghav', branch: 'CSE', semester: 3 },
    { id: 3, name: 'Aditya', branch: 'IT', semester: 3 }
];
app.get('/students', (req, res) => {
    res.json(students);
});
app.post('/students', (req, res) => {
    const newStudent = {
        id: req.body.id,
        name: req.body.name,
        branch: req.body.branch,
        semester: req.body.semester
    };
    students.push(newStudent);
    res.status(201).json({
        message: "Student added successfully",
        student: newStudent
 });
});
app.put('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const student = students.find(s => s.id === id);
    if (!student) {
        return res.status(404).json({
            message: "Student not found"
        });
    }
    student.name = req.body.name;
    student.branch = req.body.branch;
    student.semester = req.body.semester;
    res.json({
        message: "Student updated successfully",
        student: student
    });
});
app.delete('/students/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = students.findIndex(s => s.id === id);
    if (index === -1) {
        return res.status(404).json({
            message: "Student not found"
        });
    }
    students.splice(index, 1);
    res.json({
        message: "Student deleted successfully"
    });
});
app.listen(3000, () => {
    console.log('Server is running on port 3000');
});