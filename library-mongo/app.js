const { MongoClient } = require("mongodb");

// 🔴 MongoDB Atlas Connection String (Step 3)
const uri = "mongodb+srv://koppuravurisubash119_db_user:subbu@119@cluster0.l80jcsh.mongodb.net/libraryDB?retryWrites=true&w=majority&appName=Cluster0";

// Create client
const client = new MongoClient(uri);

async function run() {
  try {
    // Connect to Atlas
    await client.connect();
    console.log("✅ Connected to MongoDB Atlas");

    // Select database & collection
    const db = client.db("libraryDB");
    const books = db.collection("books");

    // Insert sample data (run once)
    await books.insertMany([
      { title: "Clean Code", year: 2018, rating: 4.7, category: "Programming" },
      { title: "Atomic Habits", year: 2019, rating: 4.8, category: "Self-Help" },
      { title: "Deep Learning", year: 2016, rating: 4.5, category: "AI" },
      { title: "The Pragmatic Programmer", year: 2020, rating: 4.9, category: "Programming" },
      { title: "AI Basics", year: 2014, rating: 4.1, category: "AI" },
      { title: "MongoDB Guide", year: 2021, rating: 4.6, category: "Database" }
    ]);

    console.log("📚 Sample books inserted");

    // 1️⃣ find() + sort() + limit()
    const recentBooks = await books
      .find({ year: { $gt: 2015 } })
      .sort({ rating: -1 })
      .limit(5)
      .toArray();

    console.log("📘 Books after 2015:");
    console.log(recentBooks);

    // 2️⃣ createIndex()
    await books.createIndex({ title: 1 });
    console.log("📌 Index created on title");

    // 3️⃣ aggregate()
    const groupedBooks = await books.aggregate([
      {
        $group: {
          _id: "$category",
          totalBooks: { $sum: 1 }
        }
      }
    ]).toArray();

    console.log("📊 Books grouped by category:");
    console.log(groupedBooks);

  } catch (error) {
    console.error("❌ Error:", error);
  } finally {
    await client.close();
  }
}

run();
