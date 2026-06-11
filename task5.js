//Task 5: Hospital Patient Records//

let patients =[
    {patients:1, patientName:"ravi",age :65,disease:"Heart"},
     { patientId: 2, patientName: "Sai", age: 45, disease: "Eye" },
    { patientId: 3, patientName: "Manu", age: 70, disease: "Bone" }
];

//Total Patients
console.log("Total Patients:",patients.length);

//Age Above 60

for(let i=0;i<patients.length;i++){
    if(patients[i].age >60){
        console.log(patients[i].patientName);
    }
}

//disease department
function departmentInfo(disease){
    switch(disease){
        case"heart": return "Cardiology";
        case"eye": return "Ophthalamology";
        case "Bone":return "Orthopedics";
        default : return "General";
    }
}

for(let i=0;i<patients.length;i++){
    console.log(departmentInfo(patients[i].disease));
}

//Callback
function appointment(callback){
    callback();

}
appointment(function(){
    console.log("Appointment Confrimed");
});