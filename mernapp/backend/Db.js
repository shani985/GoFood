const mongoose = require("mongoose");

const mongoDB = async () => {
  try {
    // Connecting to MongoDB using async/await (no callback here)
    await mongoose.connect(mongo_url, {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("MongoDB connected successfully");
    // Fetching data using async/await (no callbacks)
    const foodItems = await mongoose.connection.db
      .collection("food_item")
      .find({})
      .toArray();
    const foodCategory = await mongoose.connection.db
      .collection("foodCategory")
      .find({})
      .toArray();
    global.foodData = foodItems;
    global.foodCategory = foodCategory;
    // console.log(global.foodData);
    // console.log(global.foodCategory);
  } catch (error) {
    console.error("Error connecting to MongoDB:", error);
  }
};

module.exports = mongoDB;
