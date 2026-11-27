import React from "react";
import { Link } from "react-router-dom";

export default function Card({ title, author, img, lazy, bookId }) {
  const proxyImage = img
    ? `https://images.weserv.nl/?url=${encodeURIComponent(
        img.replace("http://", "https://").replace("zoom=1", "zoom=2"),
      )}`
    : "https://placehold.co/300x450?text=No+Image";

  return (
    <div
      className="flex flex-col items-start w-[45%] sm:[w-30%] clickable md:w-60 gap-3 font-plus-jakarta mb-5"
      id={bookId}
    >
      <Link
        to={`/bookdetail/${bookId}`}
        className="w-full aspect-2/3 overflow-hidden shadow-[0_0_6px_2px_rgba(0,0,0,0.3)] rounded-xl"
      >
        <img
          src={proxyImage}
          alt={title || "Tidak Ada Dekskripsi"}
          className="w-full h-full object-cover"
          loading={lazy ? "lazy" : "eager"}
        />
      </Link>
      <div className="flex flex-col w-full">
        <h4 className="font-bold tracking-tight text-lg md:text-xl lg:text-2xl max-w-32 md:max-w-none text-secondary line-clamp-1">
          {title}
        </h4>
        <p className="font-medium tracking-tight text-sm md:text-md lg:text-lg text-secondary">
          {author}
        </p>
      </div>
    </div>
  );
}
