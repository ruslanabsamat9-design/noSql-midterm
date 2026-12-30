const bookstoreDB = db.getSiblingDB("OnlineBookstore");

bookstoreDB.createCollection("authors", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["name", "biography", "country", "createdAt"],
            properties: {
                name: { bsonType: "string" },
                biography: { bsonType: "string" },
                country: { bsonType: "string" },
                createdAt: { bsonType: "date" }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
});

bookstoreDB.createCollection("books", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["title", "isbn", "authorIds", "category", "price", "stock", "ratingAvg", "ratingCount", "recentReviews"],
            properties: {
                title: { bsonType: "string" },
                isbn: { bsonType: "string" },
                authorIds: { bsonType: "array", items: { bsonType: "objectId" } },
                category: { bsonType: "string" },
                price: { bsonType: ["double", "int", "long", "decimal"], minimum: 0 },
                stock: { bsonType: "int", minimum: 0 },
                ratingAvg: { bsonType: ["double", "int"], minimum: 0, maximum: 5 },
                ratingCount: { bsonType: "int", minimum: 0 },
                recentReviews: {
                    bsonType: "array",
                    items: {
                        bsonType: "object",
                        required: ["customerName", "rating", "comment", "createdAt"],
                        properties: {
                            customerName: { bsonType: "string" },
                            rating: { bsonType: "int", minimum: 1, maximum: 5 },
                            comment: { bsonType: "string" },
                            createdAt: { bsonType: "date" }
                        }
                    }
                }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
});

bookstoreDB.createCollection("customers", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["fullName", "email", "phone", "address"],
            properties: {
                fullName: { bsonType: "string" },
                email: { bsonType: "string" },
                phone: { bsonType: "string" },
                address: { bsonType: "string" }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
});

bookstoreDB.createCollection("orders", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["customerId", "items", "total", "status", "shippingAddress"],
            properties: {
                customerId: { bsonType: "objectId" },
                items: {
                    bsonType: "array",
                    minItems: 1,
                    items: {
                        bsonType: "object",
                        required: ["bookId", "title", "quantity", "price"],
                        properties: {
                            bookId: { bsonType: "objectId" },
                            title: { bsonType: "string" },
                            quantity: { bsonType: "int", minimum: 1 },
                            price: { bsonType: ["double", "int", "long", "decimal"], minimum: 0 }
                        }
                    }
                },
                total: { bsonType: ["double", "int", "long", "decimal"], minimum: 0 },
                status: {
                    enum: ["pending", "processing", "shipped", "delivered", "cancelled"]
                },
                shippingAddress: {
                    bsonType: "object",
                    required: ["street", "city", "country"],
                    properties: {
                        street: { bsonType: "string" },
                        city: { bsonType: "string" },
                        country: { bsonType: "string" }
                    }
                }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
});

bookstoreDB.createCollection("reviews", {
    validator: {
        $jsonSchema: {
            bsonType: "object",
            required: ["bookId", "customerId", "customerName", "rating", "comment"],
            properties: {
                bookId: { bsonType: "objectId" },
                customerId: { bsonType: "objectId" },
                customerName: { bsonType: "string" },
                rating: { bsonType: "int", minimum: 1, maximum: 5 },
                comment: { bsonType: "string" }
            }
        }
    },
    validationLevel: "strict",
    validationAction: "error"
});

print("OnlineBookstore database collections created successfully!");
