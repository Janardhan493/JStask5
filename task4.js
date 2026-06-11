//Task 4: Movie Ticket Booking System//

let movies=[
    {movieName: "Jailer",ticketPrice:200,availableSeats:50,language:"Tamil"},
    {movieName: "Jalsa",ticketPrice:180,availableSeats:0,language:"Telugu"},
     {movieName: "Dragan",ticketPrice:400,availableSeats:20,language:"Telugu"},

];

//Display Movie Names
console.log("Movie Names:");
for(let i=0;i<movies.length;i++){
    console.log(movies[i].movieName);
}
//Total Available Seats
function totalSeats(movieArray){
    let total =0;
    
    for(let i=0;i<movieArray.length;i++){
        total += movieArray[i].availableSeats;
    }
    return total;
}
console.log("Total Seats:", totalSeats(movies));

// Booking Possible

for(let i=0;i<movies.length;i++){
    if(movies[i].availableSeats > 0){
        console.log(movies[i].movieName + "Booking Available");
    }
    else{
        console.log(movies[i].movieName + "House Full");
    }
}
//Language Description

function languageInfo(language){
    switch(language){
        case "Telugu" : return "Tollywood";
        case "Tamil ": return "KollyWood";
        case "Kannada" : return "Sandalwood";
        default: return "others";

    }
}

for(let i=0;i<movies.length;i++){
    console.log(languageInfo(movies[i].language));
}

//call back
function bookingConfirmation(callback){
    callback();
}
bookingConfirmation(function(){
    console.log("Ticket Booked Sucessfully");
});