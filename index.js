let books = [

    { title: "Władca Pierścieni", author: "J.R.R. Tolkien", year: 1954, available: true, rating: 5 },

    { title: "1984", author: "George Orwell", year: 1949, available: false, rating: 4 },

    { title: "Hobbit", author: "J.R.R. Tolkien", year: 1937, available: true, rating: 5 },

    { title: "Folwark zwierzęcy", author: "George Orwell", year: 1945, available: true, rating: 4 },

    { title: "Duma i uprzedzenie", author: "Jane Austen", year: 1813, available: false, rating: 4 },

    { title: "Harry Potter", author: "J.K. Rowling", year: 1997, available: true, rating: 5 },

    { title: "Miasteczko Twin Peaks", author: "Mark Frost", year: 1990, available: true, rating: 3 }

];
let dostepneKsiazki=0;
let nieDostepneKsiazki=0;
let key;
for( key of books){
    if(key.available === true){
        console.log("Tytul : "+key.title+" Autor: "+key.author);
        dostepneKsiazki++;
    }
    else{
        nieDostepneKsiazki++;
    }
}
console.log("Dostepne: "+dostepneKsiazki);
console.log("Nie dostepne: "+nieDostepneKsiazki);

let i=0;

let searchAuthor= "Jane Austen";

while(books.length >i){
    if(books[i].author === searchAuthor){
        console.log("Ksiazki autora "+searchAuthor+": "+books[i].title);
    }
i++;
}


