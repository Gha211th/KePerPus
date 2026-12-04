import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Search } from "lucide-react";

export default function LibraryPage() {
  // memberikan informasi terkait alamat search
  const location = useLocation();
  const params = new URLSearchParams(location.search);
  const query = params.get("search");

  const [bookData, setBookData] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [page, setPage] = useState(0);
  const [hasMore, setHasmore] = useState(true);

  const maxResults = 8;

  async function getBookData(reset = false) {
    if (!query) return;

    setIsLoading(true);
    try {
      const API_KEY = import.meta.env.VITE_API_KEY;
      const startIndex = reset ? 0 : page * maxResults;

      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&startIndex=${startIndex}&maxResults=${maxResults}&key=${API_KEY}`,
      );

      const data = await res.json();
      console.log(`query code= ${query}`);
      console.log(`Google api book is connected!:\n`, data);
      console.log(data.items.map((item) => item.volumeInfo));
      console.log(data.items.map((item) => item.id));

      if (reset) {
        setBookData(data.items || []);
      } else {
        setBookData((prev) => [...prev, ...(data.items || [])]);
      }
    } catch (e) {
      console.log(`status log: ${e}`);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    setBookData([]);
    getBookData(true);
  }, [query]);

  const triggerShowMore = () => {
    const addPage = page + 1;
    setPage(addPage);
    getBookData();
  };

  return (
    <main className="w-screen h-screen flex flex-col justify-center items-center">
      <h1>kePerPus first overview (connect to API)</h1>
      <h2>query: {query}</h2>
      {bookData ? (
        <p>book data length: {bookData.length}</p>
      ) : (
        <p>api is not connected</p>
      )}
      <button onClick={() => triggerShowMore()} className="category-btn">
        add more datas
      </button>
    </main>
  );
}
