const { faker } = require("@faker-js/faker");
const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGODB_URI || "mongodb://127.0.0.1:27017";
const client = new MongoClient(uri);

async function generateData() {
    try {
        await client.connect();

        const db = client.db("OnlineBookstore");

        const authorsCollection = db.collection("authors");
        const booksCollection = db.collection("books");
        const customersCollection = db.collection("customers");
        const ordersCollection = db.collection("orders");
        const reviewsCollection = db.collection("reviews");

        await Promise.all([
            authorsCollection.deleteMany({}),
            booksCollection.deleteMany({}),
            customersCollection.deleteMany({}),
            ordersCollection.deleteMany({}),
            reviewsCollection.deleteMany({})
        ]);

        // Generate authors
        const authors = Array.from({ length: 20 }, () => ({
            name: faker.person.fullName(),
            biography: faker.lorem.paragraph(),
            country: faker.location.country(),
            createdAt: faker.date.between({
                from: "2026-01-01",
                to: "2026-12-01"
            })
        }));

        const authorResult = await authorsCollection.insertMany(authors);
        const authorIds = Object.values(authorResult.insertedIds);

        // Generate customers
        const customers = Array.from({ length: 120 }, () => ({
            fullName: faker.person.fullName(),
            email: faker.internet.email(),
            phone: faker.phone.number(),
            address: faker.location.streetAddress()
        }));

        const customerResult = await customersCollection.insertMany(customers);
        const customerIds = Object.values(customerResult.insertedIds);

        // Generate books
        const books = Array.from({ length: 120 }, () => ({
            title: faker.commerce.productName() + " - " + faker.word.noun(),
            isbn: faker.string.numeric(13),
            authorIds: [faker.helpers.arrayElement(authorIds)],
            category: faker.helpers.arrayElement([
                "Programming", "Science", "Fiction",
                "Business", "History", "Education"
            ]),
            price: Number(faker.commerce.price({ min: 5, max: 100 })),
            stock: faker.number.int({ min: 0, max: 100 }),
            ratingAvg: faker.number.float({
                min: 1, max: 5, fractionDigits: 1
            }),
            ratingCount: faker.number.int({ min: 0, max: 500 }),
            recentReviews: []
        }));

        const bookResult = await booksCollection.insertMany(books);
        const bookIds = Object.values(bookResult.insertedIds);

        // Generate reviews
        const reviews = Array.from({ length: 200 }, () => {
            const customerId = faker.helpers.arrayElement(customerIds);
            const customer = customers.find((_, index) =>
                customerResult.insertedIds[index].equals(customerId)
            );

            return {
                bookId: faker.helpers.arrayElement(bookIds),
                customerId: customerId,
                customerName: customer.fullName,
                rating: faker.number.int({ min: 1, max: 5 }),
                comment: faker.lorem.sentence()
            };
        });

        await reviewsCollection.insertMany(reviews);

        // Generate orders
        const statuses = [
            "pending", "processing", "shipped",
            "delivered", "cancelled"
        ];

        const orders = Array.from({ length: 150 }, () => {
            const selectedBookId = faker.helpers.arrayElement(bookIds);
            const bookIndex = bookIds.findIndex(id => id.equals(selectedBookId));
            const book = books[bookIndex];
            const quantity = faker.number.int({ min: 1, max: 5 });

            return {
                customerId: faker.helpers.arrayElement(customerIds),
                items: [{
                    bookId: selectedBookId,
                    title: book.title,
                    quantity: quantity,
                    price: book.price
                }],
                total: Number((book.price * quantity).toFixed(2)),
                status: faker.helpers.arrayElement(statuses),
                shippingAddress: {
                    street: faker.location.streetAddress(),
                    city: faker.location.city(),
                    country: faker.location.country()
                }
            };
        });

        await ordersCollection.insertMany(orders);

        console.log("Data generation completed successfully!");
        console.log("Authors: " + await authorsCollection.countDocuments());
        console.log("Books: " + await booksCollection.countDocuments());
        console.log("Customers: " + await customersCollection.countDocuments());
        console.log("Orders: " + await ordersCollection.countDocuments());
        console.log("Reviews: " + await reviewsCollection.countDocuments());

    } catch (error) {
        console.error("Error:", error);
    } finally {
        await client.close();
    }
}

generateData();

