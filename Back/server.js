const express = require("express"); 
const cors = require("cors");
const connectCustomersDB = require("./DBConnect/connectCustomersDB");
require("./DBConnect/connectReviewsDB");
const reviewRoutes = require("./routes/reviewRoutes");
const userRoutes = require("./routes/userRoutes");

const app = express();

connectCustomersDB();


app.use(cors());
app.use(express.json());

app.use("/customers", userRoutes);
app.use("/reviews", reviewRoutes);

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});
