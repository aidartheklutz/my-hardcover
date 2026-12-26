import express from "express";
import cors from "cors";
import myBooks from "./routes/myBooksApi.js";

const app = express();
app.use(express.json());
app.use(express.urlencoded());
app.use(cors({ origin: "http://localhost:5173" }));

app.use("/api/books", myBooks);

const PORT = 5000;
app.listen(PORT, () => {
	console.log("Сервер запущен на localhost:", PORT);
});
