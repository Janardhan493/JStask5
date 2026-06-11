//Task 1: Student Management System//

//student data

let student=[
    {
        id:101,
        name:"Jaan",
        deparment:"CSE",
        marks:85

    },
    {
        id :102,
        name:"Sai",
        deparment:"ECE",
        marks:80
    },
    {
        id:103,
        name:"rahim",
        deparment:"Mech",
        marks:70

    },
    {
        id:104,
        name:"Ravi",
        deparment:"CSE",
        marks:80
    }
];
//1.Display all students
console.log("All Students:");

for(let i=0;i<student.length;i++){
    console.log(student[i].name);
}

//2.calculate total marks

function calculateTotalMarks(studentArray){
    let totalMarks =0;

    for(let i=0;i<studentArray.length;i++){
        totalMarks=totalMarks+studentArray[i].marks;
    }
    return totalMarks;
}
console.log("Total Marks:",calculateTotalMarks(student));

//3.students Scored above 80

console.log("students scored above 80");

for(let i=0;i<student.length;i++){
    if(student[i].marks>80){
        console.log(student[i].name + "-"+student[i].marks);
    }

}

//4.Display Grade

function  getGrade(marks){
    if(marks>=90){
        return "A";
    }
    else if(marks >=75){
        return "B";

    }
    else if(marks >=60){
        return "c";
    }
    else {
        return "Fail";
    }
}
console.log("\n--- Student Grades----");

for(let i =0;i<student.length;i++){
    console.log(
        student[i].name+ " :" +getGrade(student[i].marks));


}

//5.Function to print Student Details

function printStudentsDetails(student){
    console.log("\nStudent Details");
    console.log("ID :",student.id);
    console.log("Name: ",student.name);
    console.log("Deparment: ",student.deparment);
    console.log("Marks :",student.marks);
    console.log("Grade:",getGrade(student.marks));
}

//print all student details

for(let i=0;i<student.length;i++){
    printStudentsDetails(student[i]);
}