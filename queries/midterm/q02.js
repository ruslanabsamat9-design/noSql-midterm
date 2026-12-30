const database = db.getSiblingDB("OnlineBookstore");
const author = database.authors.findOne();

const result = database.books.insertMany([
    {
        title: "Temporary Book One",
        isbn: "9990000000002",
        authorIds: [author._id],
        category: "Temporary",
        price: 15.99,
        stock: 10,
        ratingAvg: 4,
        ratingCount: 2,
        recentReviews: []
    },
    {
        title: "Temporary Book Two",
        isbn: "9990000000003",
        authorIds: [author._id],
        category: "Temporary",
        price: 19.99,
        stock: 5,
        ratingAvg: 3,
        ratingCount: 1,
        recentReviews: []
    }
]);

print("Inserted books:");
printjson(result);
