import "tailwindcss";
import "./header.css";

export default function Logo() {
  return (
    <div className="logo-div items-center bg-white rounded-l-full pr-2">
      <div className=" bg-animated-gradient rounded-full h-10 w-10 p-0.5">
        <img
          src="/logo-image-wb.png"
          alt="Logo"
          className=" rounded-full shadow-lg"
        />
      </div>
      <p className="logo-text gradient-text">QodComit</p>
    </div>
  );
}
