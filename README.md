# Online Bookstore — NoSQL Midterm Project

## 1. Project Description

Online Bookstore is a database-driven application for managing an online bookstore.

The project uses MongoDB as a NoSQL database and JavaScript with Node.js as the backend runtime. The application connects to MongoDB and performs read and write operations.

## 2. Technologies

- JavaScript — main programming language
- Node.js — JavaScript runtime
- MongoDB — NoSQL database
- MongoDB Node.js Driver — database connection and CRUD operations
- Faker.js — test data generation
- dotenv — environment variable management

## 3. Database Collections

The database is named OnlineBookstore and contains five collections:

1. authors — author information
2. books — book details, prices, stock and ratings
3. customers — customer information
4. orders — customer orders and embedded order items
5. reviews — book reviews and ratings

## 4. Project Structure

- data/ — generated data and JSON export
- schema/ — collection validators and validation test
- queries/midterm/ — ten MongoDB query examples
- app/ — JavaScript backend application
- docs/ — project documentation

## 5. Installation

Install dependencies:

    npm install

Create a .env file in the project root:

    MONGODB_URI=mongodb://127.0.0.1:27017

## 6. Database Setup

Create collections and JSON Schema validators:

    mongosh "mongodb://127.0.0.1:27017" --file schema/create_collections.js

Generate sample data:

    node data/generate_data.js

Import authors from JSON:

    mongoimport --uri="mongodb://127.0.0.1:27017" --db=OnlineBookstore --collection=authors --file=data/authors.json --drop

Note: The data generator clears existing documents before generating new data. Run it only when you intend to regenerate the dataset.

## 7. JavaScript Application

The backend application is located in app/bookstore.js.

It connects to MongoDB using the MongoDB Node.js Driver.

The application demonstrates:

- Database connection
- INSERT operation using insertOne()
- READ operation using find()
- Sorting and limiting query results

Run the application:

    npm start

## 8. MongoDB Queries

The queries/midterm/ directory contains ten query files demonstrating:

- insertOne() and insertMany()
- Comparison operators: $gt, $lte
- Logical operators: $in, $ne, $and, $or, $not, $nor
- Projection, sorting and limiting
- Updates using $set and $inc
- Embedded document queries
- Collection joins using $lookup
- deleteOne() and deleteMany()

Run an individual query:

    mongosh "mongodb://127.0.0.1:27017" --file queries/midterm/q01.js

Replace q01.js with the required query file.

## 9. Schema Validation

MongoDB JSON Schema validators enforce required fields, BSON types, value ranges and allowed values.

Validation settings:

- validationLevel: strict
- validationAction: error

Run the validation test:

    mongosh "mongodb://127.0.0.1:27017" --file schema/test_validation.js

The test demonstrates that MongoDB rejects an invalid document.

## 10. Security

The .env file contains the local MongoDB connection string and is excluded from Git.

The node_modules directory is also excluded using .gitignore.
