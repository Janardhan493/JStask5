//Task 7: E-Commerce Product Dashboard//

let products=[
    {productId:1,productName:"Laptop",price:50000,stock:5},
    {productId:2,productName:"Mouse",price:500,stock:25},
    {productId:3,productName:"Keyboard",price:1500,stock:15},
];

//products
for(let i=0;i<products.length;i++){
    console.log(products[i].productName);
}

//Inventory Value
function inventoryValue(productArray){
    let total =0;

    for(let i=0;i<productArray.length;i++){
        total += productArray[i].price*productArray[i].stock;
    }
    return total;
}

console.log("Inventory Value:",inventoryValue(products));

//Stock Less Than 10
for(let i=0;i<products.length;i++){
    if(products[i].stock<10){
        console.log(products[i].productName);
    }
}

//Stock Status
for(let i=0;i<products.length;i++){
    if(products[i].stock<10){
        console.log(products[i].productName+"Low Stock");
    }
    else{
        console.log(products[i].productName+"In Stock");
    }
}
//callback

function productReport(callback){
    callback();
}

productReport(function(){
    console.log("Product Report Genrated");

});