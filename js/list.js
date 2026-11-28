async function showList() {
    const books = await getBooks();
    const list = document.getElementById("book-list");
    books.forEach(book => {
        const card = document.createElement("article");
        card.className = "book-card";
        card.innerHTML = `
         <h3>${book.title}</h3>
         <p>Author: ${book.author}</p>  
         <p>Year: ${book.year}</p>
         <p>Genre: ${book.genre}</p>
         <p>Country: ${book.country}</p>
        `;
        list.appendChild(card);

    });

}
showList();