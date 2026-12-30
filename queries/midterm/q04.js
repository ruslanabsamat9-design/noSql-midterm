const database = db.getSiblingDB("OnlineBookstore");

const result = database.books.find({
    category: { $in: ["Programming", "Science", "Business"] },
    stock: { $ne: 0 }
}).limit(10);

print("Books in selected categories with available stock:");
printjson(result.toArray());
