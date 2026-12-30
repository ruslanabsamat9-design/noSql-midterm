const database = db.getSiblingDB("OnlineBookstore");

const result = database.books.deleteOne({
    isbn: "9990000000001"
});

print("Deleted one book:");
printjson(result);
