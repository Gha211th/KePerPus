import React from "react";
import logo from "/src/assets/logo.svg";
import photos from "/src/assets/photo.webp";

export default function AboutPage() {
  return (
    <div className="w-full lg:w-4/5 xl:w-4/6 flex flex-col mx-auto mt-[6vh] md:mt-[8vh] mb-10 px-8 lg:px-0 font-plus-jakarta">
      <div className="w-full flex flex-col lg:flex-row gap-5 mb-20">
        <div className="w-full flex flex-col flex-3 justify-center ">
          <h2 className="font-bold text-blue-custom text-2xl lg:text-4xl tracking-tighter mb-3 lg:mb-7">
            Tentang Keperpus.
          </h2>
          <p className="font-medium text-secondary text-md lg:text-lg w-full lg:w-4/5 text-justify">
            KePerPus adalah website e-library(perpustakaan digital) yang
            memungkinkan pengguna menemukan eBook secara cepat, instan, nggak
            ribet dan tanpa memerlukan sesi login dan sign-in.
            <br />
            <br /> Website ini dibangun menggunakan FrameWork ReactJS,
            Tailwindcss Styling dan memanfaatkan data dari GoogleBooks API untuk
            mendapat informasi terkait buku yang relevan.
          </p>
        </div>
        <div className="bg-secondary flex items-center justify-center w-full py-32 flex-2 rounded-2xl">
          <img src={logo} alt="logo_keperpus" />
        </div>
      </div>
      <div className="w-full flex flex-col">
        <h2 className="font-bold text-blue-custom text-2xl lg:text-4xl tracking-tighter mb-3 lg:mb-7">
          Tentang Pengembang.
        </h2>
        <div className="w-full bg-secondary flex flex-col lg:flex-row items-center rounded-2xl px-10 py-10 gap-10">
          <img
            src={photos}
            className="w-[50vw] lg:w-[18vw]"
            alt="agha's picture"
          />
          <div className="flex flex-col gap-5">
            <div className="flex flex-col">
              <h2 className="font-bold text-3xl text-primary tracking-tighter">
                Agha Ar-Rafif (Gha211th)
              </h2>
              <span className="font-semibold text-lg lg:text-xl text-dominant/70">
                Tech & Code Enthusiast
              </span>
            </div>
            <p className="font-medium text-dominant text-md lg:text-lg text-justify tracking-tight">
              I’m Software Engineering Student who likes to explore the computer
              science also Tech knowledge such as operating system, etc. And now
              i’ve learned about Design, Web & Android App development. <br />
              <br />
              Now, i’m still explore & learn many things to develop my Hard &
              Soft skills. I’ll try my best for now :p.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
