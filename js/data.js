async function getBooks() {
    const response = await fetch("books.json");
    const books = await response.json();
    return books;
}