const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri);

async function main() {
    try {
        await client.connect();

        console.log("Connected to MongoDB!");

        const db = client.db("OnlineBookstore");
        const books = db.collection("books");
        const authors = db.collection("authors");

        // WRITE: Insert a new book
        const author = await authors.findOne();

        const newBook = {
            title: "Node.js Backend Development",
            isbn: Date.now().toString(),
            authorIds: [author._id],
            category: "Programming",
            price: 39.99,
            stock: 20,
            ratingAvg: 4.5,
            ratingCount: 1,
            recentReviews: []
        };

        const insertResult = await books.insertOne(newBook);

        console.log("\nNew book inserted:");
        console.log("Book ID:", insertResult.insertedId);

        // READ: Get the latest five books
        const bookList = await books.find({})
            .sort({ _id: -1 })
            .limit(5)
            .toArray();

        console.log("\nLatest five books:");

        bookList.forEach((book, index) => {
            console.log(`${index + 1}. ${book.title} | Price: $${book.price}`);
        });

    } catch (error) {
        console.error("Application error:", error);
    } finally {
        await client.close();
        console.log("\nMongoDB connection closed.");
    }
}

main();
