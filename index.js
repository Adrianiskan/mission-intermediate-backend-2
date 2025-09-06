require("dotenv").config()

const express = require("express")
const db = require("./src/configs/db")
const authRoutes = require('./src/routes/index');


const app = express()

const port = process.env.PORT || '3000'

app.use(express.json());

app.use("/api", require("./src/routes"));

app.use('/api/auth', authRoutes);


app.use("/health", (req, res) => {
    res.send({ message: "ok"});
});


app.use((err, req, res, next) => {
  console.error('Unhandled error:', err);
  res.status(500).json({ message: 'Internal Server Error' });
});


app.listen(port, () => {
    db.query("SELECT 1");
    console.log(`server is starting at ${port}`);
});