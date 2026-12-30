const database = db.getSiblingDB("OnlineBookstore");

const result = database.books.find({
    $and: [
        { price: { $gt: 20 } },
        {
            $or: [
                { category: "Programming" },
                { ratingAvg: { $gte: 4 } }
            ]
        }
    ]
}).limit(10);

print("Books matching AND and OR conditions:");
printjson(result.toArray());
