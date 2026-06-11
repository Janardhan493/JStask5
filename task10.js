//Task 10: Mobile Store Management//

let mobiles=[
    {brand:"Samsung",model:"S24",price:80000,stock:5},
     {brand:"Redmi",model:"Note13",price:18000,stock:10},
      {brand:"Apple",model:"iPhone15",price:9000,stock:3},
];
//Mobile Name
for(let i=0;i<mobiles.length;i++){
    console.log(mobiles[i].brand+" "+mobiles[i].model);
}

//Total Stock Value
let totalStockValue=0;
for(let i=0;i<mobiles.length;i++){
    if(mobiles[i].price >20000){
    console.log(mobiles[i].brand);
}
}

//Brand Category
function brandInfo(brand){
    switch(brand){
        case "Samsung":return "Android Premium";
        case "Apple":return "ios Premium";
        case "Redmi":return "Budget Premium";
        default: return "Others";
        
    }
}

for(let i=0;i<mobiles.length;i++){
    console.log(brandInfo(mobiles[i].brand));
}
//callback
function salesReport(callback){
    callback();
}
salesReport(function(){
    console.log("Sales Report Genrated");
})