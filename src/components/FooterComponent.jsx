import Logo from "../assets/logo.svg";
import { Link, useNavigate } from "react-router-dom";

export default function Footer() {
  return (
    <div className="w-full bg-secondary flex flex-col lg:flex-row py-15 px-[20%] gap-7 justify-between items-center font-plus-jakarta tracking-[-2%]">
      <div className="flex flex-col gap-3 mt-5">
        <img src={Logo} className="w-[clamp(180px,9vw,200px)]" />
        <ul className="flex flex-col items-center lg:items-start lg:flex-row text-dominant gap-3 font-medium">
          <Link to="/about" className="hover:underline">
            About KePerPus
          </Link>
          <Link to="/library" className="hover:underline">
            Library
          </Link>
          <Link to="/bookmark" className="hover:underline">
            Bookmark
          </Link>
        </ul>
      </div>
      <div className="flex flex-col text-dominant items-center lg:items-end font-medium gap-3">
        <h3>Remake By Gha211th (Agha)</h3>
        <h3>Credit to: @FaishalFaiz</h3>
      </div>
    </div>
  );
}
