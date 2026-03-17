import "tailwindcss";
import "./header.css";
import Logo from "./logo";

export default function SignUpHeader() {
  return (
    <header>
      <Logo />
      <div className=" flex justify-between items-center">
        <button className="p-3 text-2">Sign Up</button>
        <img src="/help.png" alt="Help" className="h-7 w-10 " />
      </div>
    </header>
  );
}
