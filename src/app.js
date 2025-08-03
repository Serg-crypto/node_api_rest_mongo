const express = require("express");
const mongoose = require("mongoose");
const { config } = require("dotenv");
const bodyParser = require("body-parser");
const bookRoutes = require("./routes/book_routes");

config();

const app = express();
app.use(bodyParser.json());

// conexión de la base de datos
mongoose.connect(process.env.MONGO_URL, { dbName: process.env.MONGO_DB_NAME });
const db = mongoose.connection;
app.use("/books", bookRoutes);

const port = process.env.PORT || 3000;
app.listen(port, () => {
  console.log(`Servidor iniciando en el puerto ${port}`);
});
