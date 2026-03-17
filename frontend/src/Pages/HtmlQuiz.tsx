import React from "react";
import Logo from "../Components/Header/logo";
import Quiz from "../Components/Quiz";

function HtmlQuiz() {
  return (
    <div className="bg-[url('/bg3.png')] bg-cover bg-center bg-no-repeat h-svh p-5 ">
      <div className="flex gap-85">
        <div className=" bg-white w-50 p-0.5 rounded-l-full">
          <Logo />
        </div>
        <h1 className=" text-orange-300 text-3xl font-black">HTML QUIZ</h1>
      </div>

      <Quiz />
    </div>
  );
}

export default HtmlQuiz;
