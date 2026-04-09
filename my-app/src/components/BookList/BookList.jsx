import React, { useState, useMemo } from "react";

const books = [
  { id: 1, title: "React for Dummies", pages: 320 },
  { id: 2, title: "JavaScript for Beginners", pages: 300 },
  { id: 3, title: "Modern CSS", pages: 280 },
  { id: 4, title: "Algorithms in JS", pages: 500 },
];

function BookList() {
  const [search, setSearch] = useState("");
  const [minPages, setMinPages] = useState(0);
  const [sortOrder, setSortOrder] = useState("asc");

  // useMemo for filtering, searching, and sorting
  const filteredBooks = useMemo(() => {
    let result = books.filter(
      (book) =>
        book.title.toLowerCase().includes(search.toLowerCase()) &&
        book.pages >= minPages
    );

    result.sort((a, b) =>
      sortOrder === "asc" ? a.pages - b.pages : b.pages - a.pages
    );

    return result;
  }, [search, minPages, sortOrder]);

  // useMemo for counting books with more than 400 pages
  const countOver400 = useMemo(() => {
    return books.filter((book) => book.pages > 400).length;
  }, []);

  return (
    <div>
      <h2>Book List</h2>

      <div>
        <label>
          Search by title:{" "}
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </label>
      </div>

      <div>
        <label>
          Minimum pages:{" "}
          <input
            type="number"
            value={minPages}
            onChange={(e) => setMinPages(Number(e.target.value))}
          />
        </label>
      </div>

      <div>
        <label>
          Sort by pages:{" "}
          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
          >
            <option value="asc">Ascending</option>
            <option value="desc">Descending</option>
          </select>
        </label>
      </div>

      <p>Books found: {filteredBooks.length}</p>
      <p>Books with more than 400 pages: {countOver400}</p>

      <ul>
        {filteredBooks.map((book) => (
          <li key={book.id}>
            {book.title} - {book.pages} pages
          </li>
        ))}
      </ul>
    </div>
  );
}

export default BookList;
