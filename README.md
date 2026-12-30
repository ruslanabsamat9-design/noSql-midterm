# Online Bookstore - NoSQL Midterm Project

## Project Description
Online Bookstore is a MongoDB-based database project for managing an online book store.

The system stores information about authors, books, customers, orders, and reviews.

## Technologies
- MongoDB
- Node.js
- JavaScript
- MongoDB Node.js Driver
- Faker.js
- dotenv

## Database Collections
1. authors - author information
2. books - books and their details
3. customers - customer information
4. orders - customer orders
5. reviews - book reviews

## Project Structure
- data/ - generated and imported data
- schema/ - MongoDB collection validators
- queries/midterm/ - 10 MongoDB queries
- app/ - Node.js application
- docs/ - project documentation

## Installation

Install dependencies:

    npm install

Configure the .env file:

    MONGODB_URI=mongodb://127.0.0.1:27017

## Database Setup

Create collections and validators:

    mongosh "mongodb://127.0.0.1:27017" --file schema/create_collections.js

Generate sample data:

    node data/generate_data.js

Import authors:

    mongoimport --uri="mongodb://127.0.0.1:27017" --db=OnlineBookstore --collection=authors --file=data/authors.json --drop

## Run the Application

    npm start

The application connects to MongoDB, inserts a new book, and displays the latest five books.

## Run Queries

Execute individual query files:

    mongosh "mongodb://127.0.0.1:27017" --file queries/midterm/q01.js

There are 10 query files covering CRUD operations, filtering, sorting, projection, updates, deletion, embedded documents, and lookup.

## Validation Test

    mongosh "mongodb://127.0.0.1:27017" --file schema/test_validation.js

## Data
The database contains 5 collections and more than 600 generated documents.

## Security
The .env file and node_modules directory are excluded from Git using .gitignore.
