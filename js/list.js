async function showList() {
    const books = await getBooks();
    const visibleBooks = books.filter(book => !book.hidden);
    const list = document.getElementById("book-list");
    visibleBooks.forEach(book => {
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