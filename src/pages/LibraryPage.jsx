import { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Search } from "lucide-react";
import Card from "../components/CardComponents";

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

      setHasmore(items.length === maxResults);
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
    if (isLoading || !hasMore) return;
    const addPage = page + 1;
    setPage(addPage);
    getBookData(addPage, false);
  };

  return (
    <main className="w-screen min-h-[80vh] flex flex-col justify-center items-center bg-dominant">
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
      <div className="flex flex-row gap-2 font-plus-jakarta tracking-tight items-center text-primary">
        <Search size={40} />
        <h2 className="text-xl lg:text-2xl font-semibold">
          {!query
            ? "Masukan Kata Kunci Pencarian"
            : isLoading || bookData.length === 0
              ? "Sedang Memuat data...."
              : `${bookData.length} untuk pencarian ${query}`}
        </h2>
      </div>
    </main>
  );
}
