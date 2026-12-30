const database = db.getSiblingDB("OnlineBookstore");

const notExpensive = database.books.find({
    price: { $not: { $gt: 50 } }
}).limit(5);

const norResult = database.books.find({
    $nor: [
        { category: "Programming" },
        { category: "Science" }
    ]
}).limit(5);

print("NOT operator:");
printjson(notExpensive.toArray());

print("NOR operator:");
printjson(norResult.toArray());
