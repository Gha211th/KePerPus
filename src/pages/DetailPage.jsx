import React, { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Bookmark, BookMarked, Grid2x2, Target } from "lucide-react";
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
        {
          /* ambil data buku menggunakan berdasarkan id-nya*/
        }
        const res = await fetch(
          `https://www.googleapis.com/books/v1/volumes/${id}?key=${API_KEY}`,
        );

        if (!res.ok) {
          throw new Error(`ERROR ${res.status}: ${res.statusText}`);
        }

        const data = await res.json();

        {
          /* simpan data kedalam state 'books'*/
        }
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
      <main className="w-full lg:w-4/5 xl:w-4/6 flex flex-col mx-auto mt-[6vh] md:mt-[8vh] mb-10 px-5 lg:px-0">
        <div className="w-full min-h-10 bg-secondary rounded-2xl mb-2">
          <div className="w-full min-h-9 bg-grey-pulse rounded-2xl animate-pulse"></div>
        </div>
        <div className="w-full min-h-[50vh] bg-secondary flex flex-col md:flex-row items-center justify-between gap-5 rounded-2xl p-10 lg:p-10">
          <div className="w-full md:w-3/11 h-110 bg-grey-pulse relative overflow-hidden rounded-lg animate-pulse"></div>

          {/* skeleton deskripsi*/}
          <div className="w-full flex flex-col items-start justify-between animate-pulse gap-8">
            {/* skeleton title, author, & bookmark button*/}
            <div className="w-full flex flex-col lg:flex-row justify-between">
              <div className="flex flex-col gap-3">
                <div className="w-[200px] h-10 bg-grey-pulse rounded-md"></div>
                <div className="w-[300px] h-7 bg-grey-pulse rounded-md"></div>
              </div>
              <div className="w-[200px] h-12 bg-grey-pulse rounded-md"></div>
            </div>
            {/* skeleton deskripsi mengenai buku*/}
            <div className="w-full flex flex-col gap-2">
              <div className="w-full h-4 bg-grey-pulse rounded-md"></div>
              <div className="w-full h-4 bg-grey-pulse rounded-md"></div>
              <div className="w-full h-4 bg-grey-pulse rounded-md"></div>
              <div className="w-full h-4 bg-grey-pulse rounded-md"></div>
            </div>
            {/* skeleton category*/}
            <div className="w-[300px] h-10 bg-grey-pulse rounded-md"></div>
            {/* skeleton ratig, page, bahasa & link book*/}
            <div className="w-full flex flex-row justify-between">
              <div className="w-[400px] h-12 bg-grey-pulse rounded-md"></div>
              <div className="w-[200px] h-12 bg-grey-pulse rounded-md"></div>
            </div>
          </div>
        </div>
      </main>
    );

  if (!books) {
    return (
      <div className="w-full h-[60vh] flex flex-col justify-center items-center ">
        <p className="font-plus-jakarta font-semibold tracking-tight text-2xl lg:text-4xl text-primary">
          !Buku tidak ditemukan.
        </p>
        <a
          onClick={() => navigate(-1)}
          className="font-plus-jakarta font-semibold tracking-tight text-xl lg:text-2xl text-secondary cursor-pointer hover:text-shadow-secondary hover:scale-95 transition-all duration-300 mt-5"
        >
          ← Kembali
        </a>
      </div>
    );
  }

  const bookInfo = books.volumeInfo;

  console.log(bookInfo);

  const originalImg =
    bookInfo.imageLinks?.thumbnail || bookInfo.imageLinks?.smallThumbnail;

  const hiResImg = originalImg
    ? `https://images.weserv.nl/?url=${encodeURIComponent(
        originalImg
          .replace("zoom=1", "zoom=3")
          .replace("zoom=2", "zoom=3")
          .replace("http://", ""),
      )}&w=800&h=1200&fit=cover`
    : "https://placehold.co/300x450?text=No+Image";

  return (
    <main className="w-full lg:w-4/5 xl:w-4/6 flex flex-col mx-auto mt-[3vh] px-5 lg:px-0 mb-10">
      <a
        onClick={() => navigate(-1)}
        className="w-full font-plus-jakarta font-bold tracking-tight text-xl lg:text-2xl text-primary cursor-pointer hover:text-orange-custom transition-all duration-300 mb-2"
      >
        ← Kembali
      </a>
      <div className="w-full h-fit bg-secondary flex flex-col md:flex-row gap-5 rounded-2xl p-10 lg:p-10">
        {/* container gambar buku */}
        <div className="h-fit w-full md:w-3/11 rounded-lg">
          <img src={hiResImg} alt="gambar buku" className="rounded-lg" />
        </div>
        {/* container deskripsi*/}
        <div className="w-full lg:w-8/11 flex flex-col items-start justify-between gap-8">
          {/* skeleton title, author, & bookmark button*/}
          <div className="w-full flex flex-col lg:flex-row justify-between font-plus-jakarta">
            <div className="flex flex-col text-dominant tracking-tight gap-2">
              <h2 className="text-2xl lg:text-3xl font-bold">
                {bookInfo.title}.
              </h2>
              <p className="text-lg lg:text-xl font-medium">
                {bookInfo.authors[0]}
              </p>
              <p className="text-dominant/70 font-medium text-md lg:text-lg">
                {bookInfo.publishedDate || "Tanggal tidak diketahui"} · {` `}
                {bookInfo.publisher || "penerbit tidak diketahui"}
              </p>
            </div>
            <div className="w-fit h-fit flex justify-end items-center px-5 py-2 ml-0 lg:ml-5 mt-3 bg-primary text-secondary rounded-full hover:scale-95 transition-all duration-300">
              <a
                onClick={toggleBookMark}
                className="flex items-center justify-center text-lg cursor-pointer font-medium"
              >
                <Bookmark
                  className={bookMark ? "text-white" : "text-secondary"}
                />{" "}
                <span className={bookMark ? "text-white" : "text-secondary"}>
                  {bookMark ? "Tersimpan" : "Bookmark"}
                </span>
              </a>
            </div>
          </div>
          {/* skeleton deskripsi mengenai buku*/}
          <p
            className="font-medium tracking-tight line-clamp-5 text-dominant"
            dangerouslySetInnerHTML={{
              __html: DOMPurify.sanitize(
                bookInfo.description || "<p>Tidak ada deskripsi tersedia.</p>",
              ),
            }}
          ></p>
          {/* skeleton category*/}
          <span className="flex text-dominant text-md lg:text-lg mb-2 items-center line-clamp-1 gap-2">
            <Grid2x2 />
            Category:{` `}
            {bookInfo.categories
              ? bookInfo.categories.slice(0, 2).join(", ") +
                (bookInfo.categories > 2 ? ", ..." : "")
              : "tidak ada kategori"}
            ;
          </span>
          {/* skeleton ratig, page, bahasa & link book*/}
          <div className="w-full flex flex-col lg:flex-row justify-between gap-8">
            <div className="w-full flex flex-row items-center gap-5 text-dominant">
              <div className="w-fit flex flex-col justify-center text-center">
                <h4 className="text-lg lg:text-xl leading-5 font-semibold">
                  {bookInfo.pageCount}
                </h4>
                <p className="text-md lg:text-lg">Halaman</p>
              </div>
              <div className="w-0.5 min-h-[40px] bg-dominant"></div>
              <div className="w-fit flex flex-col justify-center text-center">
                <h4 className="text-lg lg:text-xl leading-5 font-semibold">
                  {bookInfo.averageRating || "-"}
                </h4>
                <p className="text-md lg:text-lg">Rating</p>
              </div>
              <div className="w-0.5 min-h-[40px] bg-dominant"></div>
              <div className="w-fit flex flex-col justify-center text-center">
                <h4 className="text-lg lg:text-xl leading-5 font-semibold">
                  {bookInfo.language?.toUpperCase()}
                </h4>
                <p className="text-md lg:text-lg">Bahasa</p>
              </div>
            </div>
            <a
              href={bookInfo.previewLink || "#"}
              target="_blank"
              rel="noopener noreferrer"
              className="font-plus-jakarta font-semibold text-dominant bg-primary px-5 py-2 shrink-0 inline-flex items-center justify-center rounded-full hover:scale-95 transition-all duration-300"
            >
              Lihat lebih lanjut →
            </a>
          </div>
        </div>
      </div>
    </main>
  );
}
