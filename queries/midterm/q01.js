const database = db.getSiblingDB("OnlineBookstore");
const author = database.authors.findOne();

const result = database.books.insertOne({
    title: "MongoDB Advanced Guide",
    isbn: "9990000000001",
    authorIds: [author._id],
    category: "Programming",
    price: 45.99,
    stock: 25,
    ratingAvg: 4.5,
    ratingCount: 10,
    recentReviews: []
});

print("Inserted book:");
printjson(result);
