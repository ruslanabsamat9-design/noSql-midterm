const database = db.getSiblingDB("OnlineBookstore");

const embeddedResult = database.orders.find({
    "items.quantity": { $gte: 2 }
}).limit(5);

print("Orders with embedded items quantity >= 2:");
printjson(embeddedResult.toArray());

const lookupResult = database.orders.aggregate([
    {
        $lookup: {
            from: "customers",
            localField: "customerId",
            foreignField: "_id",
            as: "customer"
        }
    },
    { $unwind: "$customer" },
    {
        $project: {
            _id: 0,
            total: 1,
            status: 1,
            customerName: "$customer.fullName",
            customerEmail: "$customer.email"
        }
    },
    { $limit: 5 }
]);

print("Orders joined with customers:");
printjson(lookupResult.toArray());
