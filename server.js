const express = require("express");
const app = express();
const port = 5555;

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));

let bookData = [
    {
        id: 1,
        bookName: "Ice and Fire",
        bookAuthor: "George RR Martin",
        bookPages: 500,
        bookPrice: 5000,
        available: true
    },
    {
        id: 2,
        bookName: "Ice and Fire",
        bookAuthor: "George RR Martin",
        bookPages: 500,
        bookPrice: 5000,
        available: true
    }
];


// Add Book Page
app.get("/", (req, res) => {
    res.render("addBook");
});


// Add New Book
app.post("/allBooks", (req, res) => {

    const newBookData = {
        id: bookData.length + 1,
        bookName: req.body.bookName,
        bookAuthor: req.body.bookAuthor,
        bookPages: req.body.bookPages,
        bookPrice: req.body.bookPrice,
        available: true
    };

    bookData.push(newBookData);

    res.redirect("/allBooks");
});


// Show All Books
app.get("/allBooks", (req, res) => {
    res.render("allBook", { bookData });
});


// Issue Book
app.post("/issue/:id", (req, res) => {

    const book = bookData.find((b) => b.id == req.params.id);

    if (book) {
        book.available = false;
    }

    res.redirect("/allBooks");
});


// Return Book
app.post("/return/:id", (req, res) => {

    const book = bookData.find((b) => b.id == req.params.id);

    if (book) {
        book.available = true;
    }

    res.redirect("/allBooks");
});


// Delete Book
app.post("/delete/:id", (req, res) => {

    bookData = bookData.filter((b) => b.id != req.params.id);

    res.redirect("/allBooks");
});


app.listen(port, () => {
    console.log(`Server is running on http://localhost:${port}`);
});