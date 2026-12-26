import Database from "better-sqlite3";
const db = new Database("./backend/data.sqlite");
const tableName = `'hardcover-export-Hxj2XZ3YFQnUjRuu'`;

// почему-то где-то не отображались оценки так что пришлось добавить их вручную
const addMissing = db.prepare(
	`UPDATE "hardcover-export-Hxj2XZ3YFQnUjRuu" SET Rating = ? WHERE Title = ?`,
);
addMissing.run("4.5", "Fight Club");
addMissing.run("5.0", "I, Robot");
addMissing.run("4.0", "The Great Gatsby");

console.log(
	db
		.prepare(
			`SELECT * FROM ${tableName} WHERE Status = 'Read' ORDER BY "Date Finished" ASC`,
		)
		.all(),
);

export function getAllBooks() {
	const result = db
		.prepare(
			`SELECT * FROM ${tableName} WHERE Status = 'Read' ORDER BY "Date Finished" DESC`,
		)
		.all();
	return result;
}

export function getBooksInInterval(startDate, endDate) {
	const result = db
		.prepare(
			`SELECT * FROM ${tableName} WHERE ("Date Finished" BETWEEN ? AND ?) AND Status = 'Read' ORDER BY "Date Finished" DESC`,
		)
		.all(startDate, endDate);
	return result;
}
