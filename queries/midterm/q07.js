const database = db.getSiblingDB("OnlineBookstore");

const book = database.books.findOne({ stock: { $gt: 0 } });

const result = database.books.updateOne(
    { _id: book._id },
    {
        $set: { featured: true },
        $inc: { stock: -1 }
    }
);

print("Updated book:");
printjson(result);
printjson(database.books.findOne({ _id: book._id }));
