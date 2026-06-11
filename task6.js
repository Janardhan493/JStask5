// Task 6: Library Management System

let books = [
    { bookId: 1, bookName: "Java", author: "James", price: 600, category: "Programming" },
    { bookId: 2, bookName: "SQL", author: "Allen", price: 450, category: "Database" },
    { bookId: 3, bookName: "DSA", author: "Mark", price: 700, category: "Programming" }
];

// Book Names
console.log("Book Names:");

for(let i = 0; i < books.length; i++){
    console.log(books[i].bookName);
}

// Total Book Value
function totalBookValue(bookArray){

    let total = 0;

    for(let i = 0; i < bookArray.length; i++){
        total += bookArray[i].price;
    }

    return total;
}

console.log("Total Value:", totalBookValue(books));

// Books Above 500
console.log("Books Above 500:");

for(let i = 0; i < books.length; i++){

    if(books[i].price > 500){
        console.log(books[i].bookName);
    }
}

// Category Info
function categoryInfo(category){

    switch(category){

        case "Programming":
            return "Coding Books";

        case "Database":
            return "Database Books";

        default:
            return "Other Books";
    }
}

console.log("Categories:");

for(let i = 0; i < books.length; i++){
    console.log(categoryInfo(books[i].category));
}

// Issue Book
function issueBook(bookName){
    return bookName + " Issued Successfully";
}

console.log(issueBook("Java"));