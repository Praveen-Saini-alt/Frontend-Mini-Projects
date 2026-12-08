let searchInput = document.getElementById("searchInput");
let searchBtn = document.getElementById("searchBtn");
let searchResults = document.getElementById("searchResults");
let spinner = document.getElementById("spinner");

function displayBooks(books) {
    searchResults.textContent = "";
    books.forEach(function(book) {
        let col = document.createElement("div");
        col.classList.add("col-6", "col-md-3");

        let bookItem = document.createElement("div");
        bookItem.classList.add("book-item");

        let image = document.createElement("img");
        image.src = book.imageLink;
        image.classList.add("book-item");

        // let title = document.createElement("h3");
        // title.classList.add("book-title");
        // title.textContent = book.title;

        let author = document.createElement("p");
        author.textContent = book.author;
        author.classList.add("author");
        // author.textContent = "Author: " + book.author;

        bookItem.appendChild(image);
        // bookItem.appendChild(title);
        bookItem.appendChild(author);
        col.appendChild(bookItem);
        searchResults.appendChild(col);
    });
}

function searchBooks(event) {
    if (event.key === "Enter") {
        spinner.classList.remove("d-none");
        searchResults.textContent = "";
        let inputValue = searchInput.value;
        let url = "https://apis.ccbp.in/book-store?title=" + inputValue;

        fetch(url)
            .then(function(response) {
                return response.json();
            })
            .then(function(data) {
                spinner.classList.add("d-none");
                displayBooks(data.search_results);
            });
    }
}

searchInput.addEventListener("keydown", searchBooks);
// searchBtn.addEventListener("click",function(){
//   searchBooks(); 
// });