const express = require("express");
const app = express();
const port = 3000;
app.use(express.json());
let books = [
  { id: 1, title: "Good Boy", author: "Bijju" },
  { id: 2, title: "Good Girl", author: "Deepu" },
  { id: 3, title: "ultra legend", author: "Anki" },
  { id: 4, title: " Miss Perfect", author: "Pusha" },
];
app.get("/books", (req, res) => {
  res.json(books);
});
app.get("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });
  res.json(book);
});
app.post("/books", (req, res) => {
  const { title, author } = req.body;
  if (!title || !author) {
    return res.status(400).json({ message: "Title and author required" });
  }
  const newBook = {
    id: books.length ? books[books.length - 1].id + 1 : 1,
    title,
    author,
  };
  books.push(newBook);
  res.status(201).json(newBook);
});
app.put("/books/:id", (req, res) => {
  const book = books.find(b => b.id === parseInt(req.params.id));
  if (!book) return res.status(404).json({ message: "Book not found" });

  const { title, author } = req.body;
  if (title) book.title = title;
  if (author) book.author = author;

  res.json(book);
});
app.delete("/books/:id", (req, res) => {
  const bookIndex = books.findIndex(b => b.id === parseInt(req.params.id));
  if (bookIndex === -1) return res.status(404).json({ message: "Book not found" });

  const deletedBook = books.splice(bookIndex, 1);
  res.json({ message: "Book deleted", book: deletedBook[0] });
});
app.listen(port, () => {
  console.log(`🚀 Server running at http://localhost:${port}`);
});
