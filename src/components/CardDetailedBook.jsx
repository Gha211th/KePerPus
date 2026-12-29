import { useNavigate } from "react-router-dom";
import { Grid2x2, BookOpenText } from "lucide-react";
import { TextAnimate } from "./ui/text-animate";

export default function CardDetailedBook({
  img,
  title,
  author,
  desc,
  category,
  pages,
  query,
  bookselling,
}) {
  const navigate = useNavigate();

  const changeQuery = (query) => {
    navigate(`/library?search=${encodeURIComponent(query)}`);
  };

  return (
    <div className="w-full flex flex-col-reverse justify-between gap-2 lg:gap-5">
      <div className="w-full h-full flex flex-col bg-secondary rounded-2xl overflow-hidden p-6 font-plus-jakarta clickable-2 cursor-pointer">
        <div className="w-full flex flex-col md:flex-row gap-10 items-center">
          <div className="w-1/2 lg:w-1/4 shrink-0">
            <img src={img} className="w-full h-full object-cover rounded-lg" />
          </div>
          <div className="w-full flex flex-col flex-3 tracking-tight">
            <h1 className="font-bold text-dominant text-lg xl:text-4xl">
              {title}
            </h1>
            <h4 className="font-medium text-dominant text-sm xl:text-xl">
              {author}
            </h4>
            <p className="font-normal text-dominant my-7 text-sm xl:text-lg line-clamp-5">
              {desc}
            </p>
            <span className="flex font-medium text-dominant text-sm lg:text-lg xl:text-xl mb-2 items-center gap-2">
              <Grid2x2 />
              Category: {category}
            </span>
            <span className="flex font-medium text-dominant text-sm lg:text-lg xl:text-xl mb-2 items-center gap-2">
              <BookOpenText />
              Pages Count: {pages}
            </span>
          </div>
        </div>
      </div>
      <div className="w-full flex flex-row justify-between items-center">
        <TextAnimate
          className="font-bold text-primary tracking-tight leading-auto text-xl lg:text-3xl"
          animate="slideDown"
          by="word"
          as="span"
          once={true}
          duration={1.0}
        >
          {bookselling}
        </TextAnimate>
        <button
          className="w-fit text-dominant bg-primary px-4 py-3 font-semibold text-xs lg:text-lg rounded-full clickable-2 cursor-pointer"
          onClick={() => changeQuery(query)}
        >
          +Lihat lebih banyak
        </button>
      </div>
    </div>
  );
}
