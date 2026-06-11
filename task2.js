//Task 2: Employee Payroll System//
let employees=[
    {id:1,name:"ravi",salary:35000,department:"IT"},
    {id:2,name:"sai",salary :28000,department:"HR"},
     {id:3,name:"raj",salary:34000,department:"Finance"},
     {id:4,name:"shesh",salary :26000,department:"IT"},
     {id:5,name:"raghu",salary :32000,department:"HR"},
    
];

//Employee Names
console.log("Employee Names: ");
for(let emp of employees){
    console.log(emp.name);
}

//total Salary Expense

function totalSalary(arr){
    let total=0;

    for(let emp of arr){
        total += emp.salary;
    }
    return total;
}
console.log("Total Salary Expense:",totalSalary(employees));

//Salary Above 30000
console.log("Employees Above :");
 for(let emp of employees){
    if(emp.salary > 30000){
        console.log(emp.name);
    }
 }

 //department Description

 function departmentInfo(department){
      switch(department){
        case "IT":
            return "Software Development";
            case "HR":
                return "Human Resources";
                case "Finance":
                    return "Accounts Department";
                    default:
                        return "Unknow Department";
      }
 }

 for(let emp of employees){
    console.log(emp.name,"-",departmentInfo(emp.department));
 }
 //callback Function

 function payrollReport(callback){
    callback();
 }
 payrollReport(function(){
    console.log("Payroll Report Genrated Sucessfully");
 });