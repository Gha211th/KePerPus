import Logo2 from "../assets/logo2.svg";
import { useNavigate } from "react-router-dom";

export default function SearchCard() {
  const navigate = useNavigate();

  const toLibraryPage = () => {
    navigate(`/library`);
  };

  return (
    <div className="flex flex-col justify-center items-center font-plus-jakarta">
      <div className="flex flex-row gap-2 items-center">
        <img src={Logo2} alt="logo" width={60} />
        <h2 className="font-bold text-2xl lg:text-4xl tracking-tight text-blue-custom">
          Yuk Mulai Membaca!
        </h2>
      </div>
      <p className="text-center px-0 lg:px-30 xl:px-60 font-medium text-md lg:text-lg text-secondary mt-2 tracking-tight">
        Nggak ada alesan lagi buat nggak baca buku, karena tinggal beberapa klik
        semua bisa teratasi oleh “KePerPus”
      </p>
      <button
        className="mt-6 w-fit text-dominant bg-primary px-5 py-3 font-semibold text-sm lg:text-lg rounded-full clickable-2 cursor-pointer"
        onClick={() => toLibraryPage()}
      >
        Mulai Cari Buku →
      </button>
    </div>
  );
}
