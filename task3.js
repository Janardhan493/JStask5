//Task 3: Online Food Order System//

let foods =[     
    {id:1, foodName:"Biryani",price:250,category:"MainCourse"},
     {id:2, foodName:"pizza",price:350,category:"FastFood"},
      {id:3, foodName:"burger",price:180,category:"FastFood"},
       {id:4, foodName:"Ice",price:120,category:"Dessert"},
        {id:4, foodName:"Panneer",price:220,category:"MainCourse"},
];

//Food Names
console.log("Food Names");
for(let food of foods){
    console.log(food.foodName);
}

//Total Menu Value

function totalMenuValue(arr){
    let total =0;

    for(let food of arr){
        total += food.price;
    }
    return total;
}
console.log("Total Menu Value:",totalMenuValue(foods));

//Foods Above 200
console.log("Foods Above 200:");
for(let food of foods){
    if(food.price > 200){
        console.log(food.foodName);
    }
}

//Category Description

function categoryInfo(category){
    switch(category){
        case "FastFood":
            return "Quick Snacks";
            case "Dessert":
                return "Sweet Items";
                case "MainCourse":
                return "Full Meals";
                default :
                return "Unknown Category";


    }
}

for(let food of foods){
    console.log(food.foodName,"-",categoryInfo(food.category));
}

//callback Function

function orderConfirmation(callback){
    callback();
}
orderConfirmation(function(){
    console.log("Order Confrimed Sucessfully");
});
