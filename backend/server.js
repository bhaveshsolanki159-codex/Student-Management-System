const express = require('express');
const cors = require('cors');

const app = express();

app.use(cors({
    origin: 'http://localhost:5500', // Allow requests from this origin - frontend server
    methods: ['GET', 'POST', 'PUT', 'DELETE'],
    credentials: true,
}));

app.use(express.json());


const students = [
    { id: 1, name: "Rahul", course: "MERN", status: "Active" },
    { id: 2, name: "Priya", course: "Java", status: "Active" },
    { id: 3, name: "Aman", course: "MERN", status: "Inactive" },
    { id: 4, name: "Sneha", course: "Python", status: "Active" }
];

app.get('/', (req, res) => {
    res.send(students);
});


app.get('/api/students', (req, res) => {
    res.json(students);
});

app.get('/api/students/active', (req, res) => {
    const activeStudents = students.filter(student => student.status === "Active");
    res.json(activeStudents);
})

app.get('/api/students/inactive', (req, res) => {
    const activeStudents = students.filter(student => student.status === "Inactive");
    res.json(activeStudents);
})

app.get('/api/students/count', (req, res) => {
    const count = students.length;
    res.json({ count });
});

app.listen(3000, () => {
    console.log('Server is running on http://localhost:3000');
});



