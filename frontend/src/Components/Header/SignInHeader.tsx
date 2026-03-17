import "tailwindcss";
import "./header.css";
import { Link } from "react-router-dom";
import Logo from "./logo";
export default function SignInHeader() {
  return (
    <header>
      <Logo />

      <div className=" w-35 flex justify-between items-center">
        <Link to="/login">
          {" "}
          <button
            className="
  bg-blue-500 text-white font-bold px-3 py-2 text-lg rounded-lg
  shadow-lg hover:shadow-xl
  hover:bg-green-500 transition
"
          >
            Login
          </button>
        </Link>

        <img src="/help.png" alt="Help" className="h-7 w-10 " />
      </div>
    </header>
  );
}
