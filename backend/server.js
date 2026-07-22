const express = require('express');
const dotenv = require('dotenv'); // to load environment variables from .env file
const cors = require('cors');// to allow resource sharing bw frontend and backend running on seperate ports
const connectDB = require('./config/db');//to  connect mongodb
const morgan = require('morgan');


dotenv.config();
const app = express();
app.use(cors());
app.use(express.json());
app.use(morgan('dev'));
connectDB();

app.use("/uploads", express.static('uploads'));

app.use("/api/v1/test", require("./routes/testRoutes"));
app.use("/api/v1/auth", require("./routes/authRoutes"));
app.use("/api/v1/user", require("./routes/userRoutes"));
app.use("/api/v1/restro", require("./routes/restroRoutes"));
app.use("/api/v1/category", require("./routes/categoryRoutes"));
app.use("/api/v1/food", require("./routes/foodRoutes"));
app.use("/api/v1/order", require("./routes/orderRoutes"));
app.use("/api/v1/payment", require("./routes/paymentRoutes"))
app.use("/api/v1/chatBot", require("./routes/chatBotRoutes"));
app.use("/api/v1/cart", require("./routes/cartRoutes"));


app.get('/', (req, res) => {
    //console.log("Request received");
    return res.status(200).send('<h1>Welcome to Asvigo</h1>')
});


//get the port from .env file
const port = process.env.PORT;
app.listen(port, () => {
    console.log(`server running on http://localhost:${port}/`);
});