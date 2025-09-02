let books = [
  {
    title : "abc" ,
    authorName : "anmol1" ,
    releaseYear : 2000
  },
  {
    title : "def" ,
    authorName : "anmol2" ,
    releaseYear : 1998
  },
  {
    title : "ghi" ,
    authorName : "anmol3" ,
    releaseYear : 2002
  },
  {
    title : "jkl",
    authorName : "anmol4" ,
    releaseYear : 1948
  }
]

function sortByYear (book1 , book2){
  if( book1.releaseYear < book2.releaseYear){
    return -1;
  } else if (book1.releaseYear > book2.releaseYear){
    return 1;
  } else {
    return 0;
  }
}

const filteredBooks = books.filter(book => book.releaseYear <= 1950);

filteredBooks.sort((book1 , book2) => {
  if (book1.releaseYear < book2.releaseYear) return -1;
  if (book1.releaseYear > book2.releaseYear) return 1;
  return 0;
});

 filteredBooks.sort(sortByYear);

console.log("Original books array:", books);

console.log("Filtered books (releaseYear <= 1950):", filteredBooks);

console.log("Sorted filteredBooks array:", filteredBooks);
