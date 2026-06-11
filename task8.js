//Task 8: College Admission System//

let applications = [
    {name:"Ravi",age:19,percentage:75,department:"CSE"},
    {name:"sai",age:17,percentage:80,department:"ECE"},
     {name:"Manu",age:20,percentage:50,department:"Mech"},
];

//Application Names

for(let i=0;i<applications.length;i++){
    console.log(applications[i].name);
}

//Eligibility
let eligibleCount =0;
for(let i=0;i<applications.length;i++){
    if(applications[i].age>=18 && applications[i].percentage>=60){
        console.log(applications[i].name+"Eligible");
        eligibleCount++;
    }else{
        console.log(applications[i].name+"Not Eligible");
    }

}
console.log("Eligible Students:",eligibleCount);

//Department
function departmentInfo(department){
    switch(department){
        case "CSE": return "ComputerScience";
         case "ECE": return "Electronics";
          case "MECH": return "Mechanical";
          default : return "Other";
    }

    }

    for(let i=0;i<applications.length;i++){
        console.log(departmentInfo(applications[i].department));
    }

    //callback

    function admissionResult(callback){
        callback();
    }
    admissionResult(function(){
        console.log("Admission Result Genrated");
    });
