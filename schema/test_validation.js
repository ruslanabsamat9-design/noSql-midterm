const database = db.getSiblingDB("OnlineBookstore");

try {
    database.books.insertOne({
        title: 123,
        isbn: "INVALID-TEST"
    });

    print("ERROR: Invalid document was accepted!");
} catch (error) {
    print("SUCCESS: Invalid document was rejected by JSON Schema validator.");
    print(error.message);
}
