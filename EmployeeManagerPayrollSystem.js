class Employee {
    constructor(name,id, salary) {
        this.name = name;
        this.id = id;
        this.salary = salary;
    }
    CalculateSalary() {
        console.log("Salary: " + this.salary);
    }

    displayInfo() {
        console.log("Name: " + this.name);
        console.log("ID: " + this.id);
        console.log("Salary: " + this.salary);
    }
};
class Manager extends Employee {
    constructor(incentive) {
        super("Bhuvi", 101, 50000);
        this.incentive = incentive;
    }
}