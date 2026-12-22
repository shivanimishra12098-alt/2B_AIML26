const express = require('express');

const app = express();
const PORT = 3001;

app.use(express.json());

// Employee records
let employees = [
    {
        id: 1,
        name: "Rahul",
        department: "IT",
        salary: 30000
    },
    {
        id: 2,
        name: "Priya",
        department: "HR",
        salary: 40000
    }
];

// 1. GET - Display all employees
app.get('/employees', (req, res) => {
    res.json(employees);
});

// 2. POST - Add a new employee
app.post('/employees', (req, res) => {
    const { id, name, department, salary } = req.body;

    if (id == null || !name || !department || salary == null) {
        return res.status(400).json({
            message: "All fields are required"
        });
    }

    if (employees.some(emp => emp.id === Number(id))) {
        return res.status(409).json({
            message: "Employee ID already exists"
        });
    }

    const newEmployee = {
        id: Number(id),
        name,
        department,
        salary: Number(salary)
    };

    employees.push(newEmployee);

    res.status(201).json({
        message: "Employee added successfully",
        employee: newEmployee
    });
});

// 3. PUT - Update employee salary
app.put('/employees/:id', (req, res) => {
    const id = Number(req.params.id);

    const employee = employees.find(emp => emp.id === id);

    if (!employee) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    const { salary } = req.body;

    if (salary == null || !Number.isFinite(Number(salary)) || Number(salary) < 0) {
        return res.status(400).json({
            message: "Enter a valid salary"
        });
    }

    employee.salary = Number(salary);

    res.json({
        message: "Employee salary updated successfully",
        employee
    });
});

// 4. DELETE - Remove employee
app.delete('/employees/:id', (req, res) => {
    const id = Number(req.params.id);

    const index = employees.findIndex(emp => emp.id === id);

    if (index === -1) {
        return res.status(404).json({
            message: "Employee not found"
        });
    }

    employees.splice(index, 1);

    res.json({
        message: "Employee deleted successfully"
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});
