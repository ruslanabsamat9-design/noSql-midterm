const database = db.getSiblingDB("OnlineBookstore");

const result = database.books.deleteMany({
    category: "Temporary"
});

print("Deleted temporary books:");
printjson(result);
