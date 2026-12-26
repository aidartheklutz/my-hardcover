import axios from "axios";
import { useState, useEffect } from "react";
import "bootstrap-icons/font/bootstrap-icons.css";
import "./App.css";

function App() {
	const [bookData, setBookData] = useState([]);
	const [showList, setShowList] = useState(true);
	const [startDate, setStartDate] = useState("2025-10-04");
	const [endDate, setEndDate] = useState("2026-12-22");

	function getBestBook(books) {
		let result = { Rating: 0.0, Title: "" };
		books.forEach((book) => {
			if (book.Rating > result.Rating) {
				result = book;
			}
		});

		return [result.Title, result.Rating];
	}

	function getWorstBook(books) {
		let result = { Rating: 5.0, Title: "" };
		books.forEach((book) => {
			if (book.Rating <= result.Rating) {
				result = book;
			}
		});

		return [result.Title, result.Rating];
	}

	const bestBook = getBestBook(bookData);
	const worstBook = getWorstBook(bookData);

	useEffect(() => {
		async function loadBookData() {
			const res = await axios
				.get("http://localhost:5000/api/books/")
				.then();
			setBookData(res.data);
		}

		loadBookData();
	}, []);

	async function handleSubmit(event) {
		event.preventDefault();
		const res = await axios.get("http://localhost:5000/api/books/", {
			params: { startDate, endDate },
		});
		setBookData(res.data);
	}

	return (
		<>
			<form onSubmit={handleSubmit}>
				<label htmlFor="start-date">Начало периода</label>
				<input
					id="start-date"
					type="date"
					min="2025-10-04"
					value={startDate}
					onChange={(event) => setStartDate(event.target.value)}
				/>
				<label htmlFor="end-date">Конец периода</label>
				<input
					id="end-date"
					type="date"
					max="2026-12-22"
					value={endDate}
					onChange={(event) => setEndDate(event.target.value)}
				/>
				<button type="submit">Submit</button>
			</form>

			<div className="best-rated">
				<h2>
					<b>Лучшая книга за период: </b> {bestBook[0]} ({bestBook[1]}
					)
				</h2>
			</div>

			<div className="worst-rated">
				<h2>
					<b>Худшая книга за период: </b>
					{worstBook[0]} ({worstBook[1]})
				</h2>
			</div>

			<button
				onClick={() => setShowList(!showList)}
				id="show-list-button"
			>
				<i class="bi bi-list"></i>{" "}
				{showList
					? "Скрыть полный список за период"
					: "Показать полный список за период"}
			</button>

			<div className={`full-book-list ${showList ? "" : "hidden"}`}>
				{bookData.map((book) => (
					<div className="book" key={book["Hardcover Book ID"]}>
						<div className="main-info">
							<h2 id="book-title">{book.Title}</h2>
							<h3>{book.Author}</h3>
						</div>
						<hr />
						<p>
							<b>
								<i class="bi bi-bookmark-fill"></i> Закончил
								читать:{" "}
							</b>{" "}
							{book["Date Finished"]}
						</p>
						<p>
							<b>
								<i class="bi bi-star-fill"></i> Моя оценка:{" "}
							</b>{" "}
							{book.Rating}
						</p>
					</div>
				))}
			</div>
		</>
	);
}

export default App;
