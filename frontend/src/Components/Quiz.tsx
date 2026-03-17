import { useState } from "react";
import { htmlData } from "../assets/data";
import "./Quiz.css";

export default function Quiz() {
  const [index, setIndex] = useState(0);
  const [lock, setLock] = useState(false);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [selected, setSelected] = useState<number | null>(null);

  const question = htmlData[index];

  const checkAns = (ans: number) => {
    if (lock) return;

    setSelected(ans);
    setLock(true);

    if (question.ans === ans) {
      setScore((prev) => prev + 1);
    }

    setTimeout(() => {
      nextQuestion();
    }, 1000);
  };

  const nextQuestion = () => {
    setSelected(null);
    setLock(false);

    if (index + 1 < htmlData.length) {
      setIndex((prev) => prev + 1);
    } else {
      setShowResult(true);
    }
  };

  const restartQuiz = () => {
    setIndex(0);
    setScore(0);
    setSelected(null);
    setLock(false);
    setShowResult(false);
  };

  const progressPercent = ((index + 1) / htmlData.length) * 100;

  return (
    <div className="container bg-white mx-auto mt-5 w-130 h-auto p-6 rounded-2xl">
      {!showResult ? (
        <>
          {/* Header */}
          <div className="flex justify-between text-lg items-center mb-4">
            <div className="font-medium text-purple-600">
              Question {index + 1} of {htmlData.length}
            </div>
            <div className="font-semibold text-gray-700">Score: {score}</div>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-200 h-2 rounded mb-4">
            <div
              className="bg-purple-600 h-2 rounded transition-all duration-500"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          {/* Question */}
          <p className="mb-4 font-semibold text-lg text-black">
            {index + 1}. {question.question}
          </p>

          {/* Options */}
          <ul className="space-y-3">
            {[1, 2, 3, 4].map((num) => {
              const Selected = selected === num;
              const Correct = question.ans === num;
              //   const Wrong = Selected && !Correct;

              return (
                <li
                  key={num}
                  onClick={() => checkAns(num)}
                  className={`px-4 border-2 h-auto py-4 rounded select-none transition-all duration-300
                    ${
                      lock
                        ? "cursor-default"
                        : "cursor-pointer hover:bg-gray-100"
                    }
                    ${
                      Selected
                        ? Correct
                          ? "border-green-500 bg-green-100 text-green-700"
                          : "border-red-500 bg-red-100 text-red-700"
                        : lock && Correct
                          ? "border-green-500 bg-green-100 text-green-700"
                          : "border-gray-400"
                    }
                  `}
                >
                  {question[`option${num}` as keyof typeof question]}
                </li>
              );
            })}
          </ul>
        </>
      ) : (
        <div className="text-center mt-5">
          <h2 className="text-2xl font-bold text-purple-600 mb-5">
            Quiz Completed 🎉
          </h2>
          <div className="flex justify-center items-center mb-5">
            <div className="rounded-full bg-purple-600 h-50 w-50 flex justify-center items-center">
              <div className="rounded-full bg-purple-400 h-45 w-45 flex justify-center items-center">
                <p className="text-4xl font-bold text-white">
                  {score} / {htmlData.length}
                </p>
              </div>
            </div>
          </div>

          <button
            onClick={restartQuiz}
            className="bg-purple-600 mb-10 font-medium text-white px-6 py-2 rounded-lg hover:bg-purple-700"
          >
            Restart Quiz
          </button>
        </div>
      )}
    </div>
  );
}
