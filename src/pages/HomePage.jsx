import React from "react";
import effect from "/src/assets/effect.svg";
import booksData from "/src/data/data_homepage.json";
import laut from "../assets/laut.webp";
import amba from "../assets/amba.webp";
import { useNavigate } from "react-router-dom";
import { TypingAnimation } from "../components/ui/typing-animation.tsx";
import { TextAnimate } from "../components/ui/text-animate.tsx";
import Card from "../components/CardComponents.jsx";
import CardDetailedBook from "../components/CardDetailedBook.jsx";
import SearchCard from "../components/SearchCardComponent.jsx";
import Footer from "../components/FooterComponent.jsx";

export default function HomePage() {
  const navigate = useNavigate();

  const changeQuery = (query) => {
    navigate(`/library?search=${encodeURIComponent(query)}`);
  };

  return (
    <>
      <header className="w-full min-h-[50vh] flex flex-col justify-center items-center bg-secondary font-plus-jakarta">
        <div className="text-dominant font-bold tracking-tighter text-5xl text-center lg:text-7xl mb-5 mt-10 flex flex-wrap items-center justify-center gap-2">
          <TextAnimate
            animation="slideUp"
            by="word"
            as="span"
            once={true}
            duration={0.6}
          >
            Selamat Datang di
          </TextAnimate>
          <TextAnimate
            className="text-primary"
            animation="slideUp"
            by="word"
            as="span"
            once={true}
          >
            "KePerPus"
          </TextAnimate>
        </div>
        <TypingAnimation
          className="text-white/50 text-lg lg:text-2xl text-center w-[90vw] lg:w-[50vw]"
          duration={30}
          delay={400}
        >
          Platform ‘Perpustakaan Digital’ berbasis web yang menyediakan ilmu
          pengetahuan menarik, ilmu berguna & ide-ide yang relevan.
        </TypingAnimation>
      </header>
      <img src={effect} alt="effect" className="w-full h-auto bg-dominant" />
      <main className="flex flex-col w-full md:6/10 bg-dominant mx-auto gap-[10vh] items-center justify-center font-plus-jakarta">
        {/* SESI KATEGORI */}
        <section className="w-full h-fit px-18 lg:w-4/5 xl:w-4/6 flex flex-col justify-center mt-20">
          <TextAnimate
            className="font-bold text-primary text-2xl lg:text-4xl tracking-tight text-center mb-2"
            animate="slideUp"
            as="span"
            once={true}
            duration={0.6}
          >
            Kategori Populer
          </TextAnimate>
          <ul className="w-full flex flex-wrap p-0 items-center justify-center gap-5 mt-4">
            <button
              className="category-btn"
              onClick={() => changeQuery("novel")}
            >
              Novel & Fiksi
            </button>
            <button
              className="category-btn"
              onClick={() => changeQuery("pendidikan")}
            >
              Pendidikan
            </button>
            <button
              className="category-btn"
              onClick={() => changeQuery("sains")}
            >
              Sains
            </button>
            <button
              className="category-btn"
              onClick={() => changeQuery("bisnis & ekonomi")}
            >
              Bisnis & Ekonomi
            </button>
            <button
              className="category-btn"
              onClick={() => changeQuery("bahasa & sastra")}
            >
              Bahasa & Sastra
            </button>
            <button
              className="category-btn"
              onClick={() => changeQuery("self-improvement")}
            >
              Self-Improvement
            </button>
            <button
              className="category-btn"
              onClick={() => changeQuery("book")}
            >
              +Lihat lebih banyak
            </button>
          </ul>
        </section>

        {/* SESI BUKU NOVEL */}
        <section className="w-full h-fit px-18 lg:w-4/5 xl:w-4/6 flex flex-col justify-center mb-5">
          <div className="w-full flex flex-row justify-between items-center mb-5">
            <TextAnimate
              className="font-bold text-primary text-2xl lg:text-3xl tracking-tight"
              animate="slideDown"
              as="span"
              once={true}
              duration={0.6}
            >
              Novel & Fiksi→
            </TextAnimate>
            <span
              className="font-semibold text-primary text-lg lg:text-xl tracking-tight cursor-pointer"
              onClick={() => changeQuery("Novel & Fiksi")}
            >
              Lihat Semua
            </span>
          </div>
          <div className="w-full flex flex-wrap justify-between gap-7">
            {booksData.novel_fiksi.map((book) => (
              <Card
                key={book.id}
                bookId={book.id}
                title={book.title}
                author={book.authors.join(", ")}
                img={book.thumbnail}
              />
            ))}
          </div>
        </section>

        {/* SESI BUKU BEST SELLER */}
        <section className="w-full h-fit px-18 lg:w-4/5 xl:w-4/6 flex flex-col justify-center mb-10">
          <CardDetailedBook
            bookselling={"Buku Best Seller"}
            title={booksData.book_detailed[0].title}
            author={booksData.book_detailed[0].authors[0]}
            img={laut}
            desc={booksData.book_detailed[0].desc}
            category={booksData.book_detailed[0].category}
            pages={booksData.book_detailed[0].pages}
            query={"best seller book"}
          />
        </section>

        {/* SESI BUKU BISNIS */}
        <section className="w-full h-fit px-18 lg:w-4/5 xl:w-4/6 flex flex-col justify-center my-5">
          <div className="w-full flex flex-row justify-between items-center mb-5">
            <TextAnimate
              className="font-bold text-primary text-2xl lg:text-3xl tracking-tight"
              animate="slideDown"
              as="span"
              once={true}
              duration={0.6}
            >
              Bisnis & Ekonomi→
            </TextAnimate>
            <span
              className="font-semibold text-primary text-lg lg:text-xl tracking-tight cursor-pointer"
              onClick={() => changeQuery("Bisnis & Ekonomi")}
            >
              Lihat Semua
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-7 w-full">
            {booksData.bisnis_ekonomi.map((book) => (
              <Card
                key={book.id}
                bookId={book.id}
                title={book.title}
                author={book.authors.join(", ")}
                img={book.thumbnail}
              />
            ))}
          </div>
        </section>

        {/* SESI MEGA BEST SELLER */}
        <section className="w-full h-fit px-18 lg:w-4/5 xl:w-4/6 flex flex-col justify-center mb-10">
          <CardDetailedBook
            bookselling={"Mega Best Seller"}
            title={booksData.book_detailed[1].title}
            author={booksData.book_detailed[1].authors[0]}
            img={amba}
            desc={booksData.book_detailed[1].desc}
            category={booksData.book_detailed[1].category}
            pages={booksData.book_detailed[1].pages}
            query={"mega best seller book"}
          />
        </section>

        {/* SESI BUKU PENGEMBANGAN DIRI */}
        <section className="w-full h-fit px-18 lg:w-4/5 xl:w-4/6 flex flex-col justify-center my-5">
          <div className="w-full flex flex-row justify-between items-center mb-5">
            <TextAnimate
              className="font-bold text-primary text-2xl lg:text-3xl tracking-tight"
              animate="slideDown"
              as="span"
              once={true}
              duration={0.6}
            >
              Pengembangan Diri→
            </TextAnimate>
            <span
              className="font-semibold text-primary text-lg lg:text-xl tracking-tight cursor-pointer"
              onClick={() => changeQuery("self improvment")}
            >
              Lihat Semua
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-7 w-full">
            {booksData.pengembangan_diri.map((book) => (
              <Card
                key={book.id}
                bookId={book.id}
                title={book.title}
                author={book.authors.join(", ")}
                img={book.thumbnail}
              />
            ))}
          </div>
        </section>
        <section className="w-full h-fit px-18 lg:w-4/5 xl:w-4/6 flex flex-col justify-center items-center my-10">
          <SearchCard />
        </section>
        <Footer />
      </main>
    </>
  );
}
