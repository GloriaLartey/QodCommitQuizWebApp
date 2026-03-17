import { useNavigate } from "react-router-dom";
import Logo from "../Components/Header/logo";

export default function SelectQuiz() {
  const navigate = useNavigate();

  const quizzes = [
    {
      name: "General",
      color: "bg-pink-600",
      img: "/vector.webp",
      def: "Take a general programming quiz to test your knowledge accross all programming concepts",
    },
    {
      name: "HTML",
      color: "bg-amber-600",
      img: "/html.png",
      def: "HyperText Markup Language; the standard language for creating web page structure",
    },
    {
      name: "CSS",
      color: "bg-cyan-600",
      img: "/css.png",
      def: "Cascading Style Sheets; used to style and layout web pages",
    },
    {
      name: "JavaScript",
      color: "bg-yellow-600",
      img: "/js.png",
      def: "A programming language that makes web pages interactive and dynamic",
    },
    {
      name: "React",
      color: "bg-blue-600",
      img: "/react.png",
      def: "A JavaScript library for building interactive user interfaces with reusable components",
    },
    {
      name: "Tailwind",
      color: "bg-purple-600",
      img: "/tailwind.png",
      def: "A utility-first CSS framework for quickly styling web pages",
    },
    {
      name: "Python",
      color: "bg-green-500",
      img: "/python.png",
      def: "A high-level programming language used for web, software, data analysis, and automation",
    },
  ];

  const handleQuizClick = (quizName: string) => {
    navigate(`/qr/${quizName.toLowerCase()}`);
  };

  return (
    <div className="bg-animated-gradient min-h-screen p-5">
      {/* Logo */}
      <div className="bg-white w-50 p-0.5 rounded-l-full">
        <Logo />
      </div>

      <div className="wx-auto h-auto rounded-2xl px-8 py-6 pb-13 my-9 ">
        <p className="text-3xl text-[#ffffff] font-bold pb-6 text-center">
          Select a Quiz
        </p>

        <div className="flex flex-col gap-6 justify-between ">
          {/* Two rows of three quizzes */}
          {[0, 1].map((row) => (
            <div key={row} className="flex gap-5 justify-center">
              {quizzes.slice(row * 5, row * 5 + 5).map((quiz) => (
                <div
                  className="bg-white w-100 rounded-2xl p-4"
                  key={quiz.name}
                  onClick={() => handleQuizClick(quiz.name)}
                >
                  <div
                    className={`${quiz.color} p-3 flex items-center bg-animated-gradient text-white shadow shadow-black justify-center w-auto cursor-pointer hover:opacity-90 transition`}
                  >
                    <img
                      src={quiz.img}
                      alt={quiz.name}
                      className="w-19 h-17 mt-2 "
                    />
                  </div>
                  <p className="text-2xl font-bold text-purple-900">
                    {quiz.name}
                  </p>
                  <p className="text-sl font-semibold text-gray-600">
                    {quiz.def}
                  </p>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
