const express = require('express');
const app = express();

app.use(express.json());

let employees = [
    { id: 1, name: "Rahul", salary: 30000 },
    { id: 2, name: "Amit", salary: 40000 }
];

app.get('/employees', (req, res) => {
    res.json(employees);
});

app.post('/employees', (req, res) => {
    employees.push(req.body);
    res.send("Employee Added");
});

app.put('/employees/:id', (req, res) => {
    let emp = employees.find(e => e.id == req.params.id);
    if (!emp) return res.status(404).send("Not Found");

    Object.assign(emp, req.body);
    res.send("Employee Updated");
});

app.delete('/employees/:id', (req, res) => {
    employees = employees.filter(e => e.id != req.params.id);
    res.send("Employee Deleted");
});

app.listen(3000, () => {
    console.log("Server running on port 3000");
});