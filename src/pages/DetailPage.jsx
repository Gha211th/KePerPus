import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { BookMarked } from "lucide-react";
import DOMPurify from "dompurify";

export default function DetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [books, setBooks] = useState(null);
  const [loading, setLoading] = useState(true);
  const [bookMark, setBookMark] = useState(false);
  console.log(id);

  useEffect(() => {
    const savedBookMarks = JSON.parse(localStorage.getItem("bookmark")) || [];
    setBookMark(savedBookMarks.includes(id));
  }, [id]);

  const toggleBookMark = () => {
    const savedBookMarks = JSON.parse(localStorage.getItem("bookmark")) || [];

    let updated;
    if (savedBookMarks.includes(id)) {
      updated = savedBookMarks.filter((bookId) => bookId !== id);
      setBookMark(false);
    } else {
      updated = [...savedBookMarks, id];
      setBookMark(true);
    }

    localStorage.setItem("bookmark", JSON.stringify(updated));
  };

  useEffect(() => {
    window.scrollTo(0, 0);

    async function fetchId() {
      try {
        const API_KEY = import.meta.env.VITE_API_KEY;
        const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes/${id}?key=${API_KEY}`,
        );

        if (!res.ok) {
          throw new Error(`ERROR ${res.status}: ${res.statusText}`);
        }

        const data = await res.json();
        setBooks(data);
      } catch (e) {
        console.error(`failed to fetch data: ${e}`);
      } finally {
        setLoading(false);
      }
    }

    fetchId();
  }, [id]);

  if (loading)
    return (
      <main className="w-full h-fit px-18 lg:w-4/5 xl:w-4/6 flex flex-col animate-pulse"></main>
    );

  return (
    <div className="w-full flex flex-col justify-center items-center">
      <div className="w-3/5 min-h-[50vh] bg-black"></div>
    </div>
  );
}
