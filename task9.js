//Task 9: Bus Reservation System//
let passengers=[
    {passengersId:1,name:"Ravi",seatNumber:1,ticketPrice:500,busType:"AC"},
    {passengersId:2,name:"Sai",seatNumber:2,ticketPrice:500,busType:"AC"},
    {passengersId:3,name:"Manu",seatNumber:3,ticketPrice:400,busType:"NonAC"},
];
//passengersNames

for(let i=0;i<passengers.length;i++){
    console.log(passengers[i].name);
}

//Total Collection

let totalCollection =0;
for(let i=0;i<passengers.length;i++){
    totalCollection += passengers[i].ticketPrice;
}
console.log("Total Collection:",totalCollection);

//Occupied Seats

for(let i=0;i<passengers.length;i++){
    console.log("Occupied Seats:",passengers[i].seatNumber);
}

//Bus Type

function busTypeInfo(bustype){
    switch(bustype){
        case"AC": return "Air Conditioned";
        case "NonAC": return "Normal Bus";
        default:return "Other";
    }
}
for(let i=0;i<passengers.length;i++){
    console.log(busTypeInfo(passengers[i].busType));
}

//Callback
function ticketConfirmation(callback){
    callback();
}
ticketConfirmation(function(){
    console.log("Ticket Confirmed");
});