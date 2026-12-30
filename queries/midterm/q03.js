const database = db.getSiblingDB("OnlineBookstore");

const result = database.books.find(
    {
        price: { $gt: 30, $lte: 80 }
    },
    {
        title: 1,
        price: 1,
        category: 1,
        _id: 0
    }
).sort({ price: -1 }).limit(10);

print("Books priced between 30 and 80:");
printjson(result.toArray());
