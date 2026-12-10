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

  async function getBookData(reset = false, targetPage = 0) {
    if (!query) return;

    setIsLoading(true);
    try {
      const API_KEY = import.meta.env.VITE_API_KEY;
      const startIndex = reset ? 0 : targetPage * maxResults;

      const res = await fetch(
        `https://www.googleapis.com/books/v1/volumes?q=${encodeURIComponent(query)}&startIndex=${startIndex}&maxResults=${maxResults}&key=${API_KEY}`,
      );

      const data = await res.json();
      console.log(data);

      if (reset) {
        setBookData(data.items || []);
      } else {
        setBookData((prev) => [...prev, ...(data.items || [])]);
      }

      setHasmore(data.items?.length === maxResults);
    } catch (e) {
      console.log(`status log: ${e}`);
    } finally {
      setIsLoading(false);
    }
  }

  useEffect(() => {
    setBookData([]);
    setPage(0);
    getBookData(true, 0);
  }, [query]);

  const triggerShowMore = () => {
    const addPage = page + 1;
    setPage(addPage);
    getBookData(false, addPage);
  };

  return (
    <main className="w-full flex flex-col items-center bg-dominant my-[10vh]">
      {/* HEADER PENCARIAN */}
      <div className="flex flex-row gap-2 font-plus-jakarta tracking-tight items-center text-primary mb-[5vh]">
        <Search size={40} />
        <h2 className="text-2xl lg:text-3xl font-semibold">
          {!query
            ? "Masukan Kata Kunci Pencarian"
            : isLoading || bookData.length === 0
              ? "Sedang Memuat data...."
              : `${bookData.length} untuk pencarian ${query}`}
        </h2>
      </div>

      {/* DAFTAR BUKU */}
      <div className="w-full h-fit px-18 lg:w-4/5 xl:w-4/6 flex flex-wrap justify-between gap-7 mb-5">
        {!isLoading && bookData.length === 0 && query && (
          <p className="text-2xl lg:text-3xl text-primary font-medium">
            Pencarian '{query}' tidak ditemnukan
          </p>
        )}

        {bookData.map((book) => (
          <Card
            key={book?.id}
            bookId={book?.id}
            title={book.volumeInfo?.title}
            author={book.volumeInfo?.authors?.[0]}
            img={book.volumeInfo?.imageLinks?.thumbnail}
            lazy={true}
          />
        ))}
      </div>

      {/* BUTTON TAMBAH DATA */}
      {query && !isLoading && hasMore && (
        <button onClick={() => triggerShowMore()} className="add-btn my-5">
          + Tampilkan Lebih Banyak
        </button>
      )}

      {isLoading && bookData.length > 0 && (
        <p className="text-primary font-plus-jakarta font-semibold text-xl lg:text-2xl my-5">
          Sedang memuat data...
        </p>
      )}
    </main>
  );
}
