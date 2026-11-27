import React from "react";
import effect from "/src/assets/effect.svg";
import booksData from "/src/data/data_homepage.json";
import { useNavigate } from "react-router-dom";
import { TypingAnimation } from "../components/ui/typing-animation.tsx";
import { TextAnimate } from "../components/ui/text-animate.tsx";
import Card from "../components/CardComponents.jsx";

export default function HomePage() {
  const navigate = useNavigate();

  const changeQuery = (query) => {
    navigate(`/library&seacrh=${encodeURIComponent(query)}`);
  };

  return (
    <>
      <header className="w-full min-h-[50vh] flex flex-col justify-center items-center bg-secondary font-plus-jakarta">
        <div className="text-dominant font-bold tracking-tighter text-5xl text-center lg:text-7xl mb-5 mt-10">
          <TextAnimate animation="slideUp" by="word" as="span" duration={0.6}>
            Selamat Datang di “
          </TextAnimate>
          <TextAnimate
            className="text-primary"
            animation="slideUp"
            by="word"
            as="span"
          >
            KePerPus
          </TextAnimate>
          <TextAnimate animation="slideUp" by="word" as="span" duration={0.6}>
            ”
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
      <main className="flex flex-col w-full md:6/10 bg-dominant mx-auto gap-[10vh] items-center justify-center">
        <section className="w-full h-fit px-20 lg:w-4/5 xl:w-4/6 flex flex-col justify-center my-10 font-plus-jakarta">
          <div className="w-full flex flex-row justify-between items-center mb-5">
            <h4 className="font-bold text-primary text-2xl lg:text-3xl tracking-tight">
              Novel & Fiksi→
            </h4>
            <span className="font-semibold text-primary text-lg lg:text-xl tracking-tight">
              Lihat Semua
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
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
        <section className="w-full h-fit px-20 lg:w-4/5 xl:w-4/6 flex flex-col justify-center my-10 font-plus-jakarta">
          <div className="w-full flex flex-row justify-between items-center mb-5">
            <h4 className="font-bold text-primary text-2xl lg:text-3xl tracking-tight">
              Bisnis & Ekonomi→
            </h4>
            <span className="font-semibold text-primary text-lg lg:text-xl tracking-tight">
              Lihat Semua
            </span>
          </div>
          <div className="flex flex-wrap justify-between gap-2">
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
      </main>
    </>
  );
}
