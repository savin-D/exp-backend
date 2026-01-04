import express from "express";
import mongoconnection from "./db.js";
import cors from 'cors'
import exproute from './routes/exprouter.js'
const app = express();

app.use(express.json());
app.use(cors())

app.get("/test", (req, res) => {
  res.send("this is backend");
});

mongoconnection();
const port = 2000;
app.use('/expense',exproute)
app.listen(port, () => {
  console.log("backend is running on port" + port);
});
