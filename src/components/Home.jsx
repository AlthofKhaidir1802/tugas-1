import { Link } from "react-router-dom";
import profilePic from "../assets/Gambar foto.jpg";

export default function Home() {
  return (
    <div className="hero bg-base-200 px-6 pt-10 pb-16">
      <div className="hero-content flex-col-reverse lg:flex-row-reverse lg:gap-100 gap-8">
        {/* Gambar */}
        <div className="flex flex-col items-center">
          <img
            src={profilePic}
            className="w-40 sm:w-60 md:w-72 lg:w-96 rounded-lg shadow-2xl"
            alt="Profile"
          />
          {/* Tombol - hanya di mobile muncul di bawah gambar */}
          <div className="flex gap-4 justify-center mt-6 lg:hidden">
            <Link to="/todo" className="btn btn-warning">
              Checklist
            </Link>
            <Link to="/calculator" className="btn btn-outline">
              Calculator
            </Link>
          </div>
        </div>

        {/* Teks */}
        <div className="text-center lg:text-left">
          <p className="text-warning font-semibold">HELLO!</p>
          <h1 className="text-5xl font-bold mt-4">
            I'm <span className="text-warning">Althof</span>
          </h1>
          <p className="py-6 text-lg">Saya Mahasiswa Informatika</p>
          {/* Tombol - hanya muncul di desktop */}
          <div className="hidden lg:flex gap-4 mt-4">
            <Link to="/todo" className="btn btn-warning">
              Checklist
            </Link>
            <Link to="/calculator" className="btn btn-outline">
              Calculator
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
