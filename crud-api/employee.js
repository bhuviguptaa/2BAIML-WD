const express = require('express');
const app = express();  
app.use(express.json());
let employees = [
    { id: 1, name: 'Bhuvi', department: 'CSE AIML', salary: 50000 },
    { id: 2, name: 'Raghav', department: 'CSE', salary: 60000 },
    { id: 3, name: 'Aditya', department: 'IT', salary: 55000 }
];
app.get('/employees', (req, res) => {
    res.json(employees);
});
app.post('/employees',(req,res)=>{
    const newemployee={
        id:req.body.id,
        name:req.body.name,
        department:req.body.department,
        salary:req.body.salary
    }
    employees.push(newemployee);
    res.status(201).json({
        message:"Employee added successfully",
        employee:newemployee
    });
});
app.put('/employees/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const employee=employees.find(e=>e.id===id);
    if(!employee){
        return res.status(404).json({
            message:"Employee not found"
        });
    }
    student.name=req.body.name;
    student.department=req.body.department;
    student.salary=req.body.salary;
    res.json({
        message:"Employee updated successfully",
        employee:employee
    });
});
app.delete('/employees/:id',(req,res)=>{
    const id=parseInt(req.params.id);
    const index=employees.findIndex(e=>e.id===id);
    if(index===-1){
        return res.status(404).json({
            message:"Employee not found"
        });
    }
    employees.splice(index,1);
    res.json({
        message:"Employee deleted successfully"
    });
});
app.listen(3000,()=>{
    console.log('Server is running on port 3000');
});   