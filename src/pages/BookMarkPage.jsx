import React, { useEffect, useState } from "react";
import Card from "../components/CardComponents";
import { useNavigate } from "react-router-dom";
import { img } from "motion/react-client";

export default function BookMarkPage() {
  const navigate = useNavigate();
  const [books, setBooks] = useState([]);
  const [loading, isLoading] = useState(true);

  useEffect(() => {
    {
      /*
    async function fetchBookById() {
      isLoading(true);

      const storedBook = localStorage.getItem("bookmark");
      const idBookMark = storedBook ? JSON.parse(storedBook) : [];

      if (storedBook.length === 0) {
        setBooks([]);
        isLoading(false);
        return;
      }

      try {
        const API_KEY = import.meta.env.VITE_API_KEY;
         const fetchAll = idBookMark.map((id) =>
          fetch(
            `https://www.googleapis.com/books/v1/volumes/${id}?key=${API_KEY}`,
          ).then((res) => res.json()),
        );
 
        const result = await Promise.all(fetchAll);
        setBooks(result);
        setBooks(data);
      } catch(e) {
        console.log(e)
      } finally {isLoading(false)}

      fetchBookById();*/
    }

    async function fetchBookById() {
      isLoding(true);

      const stored = localStorage.getItem("bookmark");
      const idStoredBook = stored ? JSON.parse(stored : [])

      if (stored.length === 0) {
        setBooks([])
        isLoading(false)
        return;
      }

      try {
        
      } catch (e) {
        
      }
    }
  }, []);

  return (
    <main className="w-full lg:w-4/5 xl:w-4/6 flex flex-col mx-auto mt-[3vh] px-5 lg:px-0 mb-10 font-plus-jakarta">
      <div className="w-full flex flex-row justify-between tracking-tight">
        <h3 className="text-primary font-bold text-lg lg:text-xl">
          Tersimpan ({books.length} Items)
        </h3>
        <a
          onClick={() => navigate(-1)}
          className="font-plus-jakarta font-semibold text-lg items-center lg:text-xl text-primary cursor-pointer hover:text-orange-custom transition-all duration-300 mb-2"
        >
          Kembali →
        </a>
      </div>
      {/* Loading */}
      {loading && (
        <h1 className="text-center tracking-tight text-primary text-xl lg:text-2xl font-semibold">
          Sedang memuat data....
        </h1>
      )}

      {/* ketika data = 0 */}
      {!loading && books.length === 0 && (
        <div className="w-full h-fit flex flex-col py-[20vh] items-center text-center tracking-tight bg-secondary rounded-2xl mt-3">
          <h2 className="text-xl lg:text-2xl font-semibold text-primary">
            Rak Buku-mu Kosong
          </h2>
          <p className="text-md lg:text-md font-medium text-white px-10">
            Kamu bisa menyimpan buku-buku favorit-mu ditempat ini :)
          </p>
          <button
            className="mt-6 w-fit text-dominant bg-primary px-5 py-3 font-semibold text-sm lg:text-md rounded-full clickable-2 cursor-pointer"
            onClick={() => navigate("/library")}
          >
            Mulai Cari Buku →
          </button>
        </div>
      )}
      {/* list card buku yang ditampilkan*/}
      <div className="flex flex-wrap justify-between gap-7 w-full">
        {books.map((book) => (
          <Card
            key={book.id}
            bookId={book.id}
            title={book.volumeInfo?.authors?.[0]}
            img={book.volumeInfo?.imageLinks?.thumbnail}
            lazy={true}
          />
        ))}
      </div>
    </main>
  );
}
