const express = require('express');
const app = express();
require('dotenv').config();
const authRoutes = require("./src/routes/auth.router");
const postRoutes = require("./src/routes/post.router");
const { connectToDB } = require('./src/db');




app.use(express.json());

app.use(authRoutes);
app.use(postRoutes);

app.listen(process.env.PORT, () => {
    console.log(`http://localhost:${process.env.PORT}`);
    console.log('server running on port', process.env.PORT);
    connectToDB()
});

