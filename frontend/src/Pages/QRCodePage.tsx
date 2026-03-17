import { useParams, useNavigate } from "react-router-dom";
import { QRCodeCanvas } from "qrcode.react";
import { FiDownload, FiCopy, FiCheck } from "react-icons/fi";
import { useState, useEffect } from "react";
import Logo from "../Components/Header/logo";

export default function QRCodePage() {
  const { quiz } = useParams<{ quiz?: string }>(); // quiz may be undefined
  const navigate = useNavigate();

  const [qrValue, setQrValue] = useState<string>("");
  const [copied, setCopied] = useState(false);
  const [downloaded, setDownloaded] = useState(false);

  useEffect(() => {
    if (!quiz) return;

    const quizLower: string = quiz.toLowerCase();
    const uniqueId = Date.now();

    const quizRouteMap: Record<string, string> = {
      html: "/HtmlQuiz",
      css: "/CssQuiz",
      javascript: "/JsQuiz",
      react: "/ReactQuiz",
      tailwind: "/Tailwind-Quiz",
      python: "/Python-Quiz",
    };

    const route = quizRouteMap[quizLower];
    if (!route) return;

    const url: string = `${window.location.origin}${route}?attempt=${uniqueId}`;

    // Wrap in timeout to avoid React cascade warning
    setTimeout(() => {
      setQrValue(url);
    }, 0);
  }, [quiz]);

  const handleDownload = () => {
    const canvas = document.querySelector("canvas");
    if (!canvas) return;

    const pngUrl = canvas
      .toDataURL("image/png")
      .replace("image/png", "image/octet-stream");

    const link = document.createElement("a");
    link.href = pngUrl;
    link.download = `${quiz}-quiz-qr.png`;
    link.click();

    setDownloaded(true);
    setTimeout(() => setDownloaded(false), 2000);
  };

  const handleCopy = async () => {
    if (!qrValue) return;
    try {
      await navigator.clipboard.writeText(qrValue);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error("Copy failed", err);
    }
  };

  return (
    <div className="bg-animated-gradient min-h-screen p-5 flex flex-col gap-4 justify-center">
      <div className="bg-white w-50 p-0.5 rounded-l-full">
        <Logo />
      </div>
      <div className=" flex flex-col justify-center items-center bg-white rounded-3xl py-15 mx-auto w-280">
        <div className="flex items-center justify-center gap-8 ">
          <div className=" p-5 rounded-2xl flex flex-col justify-center items-center text-center w-120p">
            <h2 className="text-2xl font-bold text-purple-900 mb-4 capitalize">
              {quiz} Quiz QR Code
            </h2>
            <h2 className="text-xl font-bold text-purple-700 mb-4">
              Scan code to start quiz
            </h2>

            <QRCodeCanvas value={qrValue || " "} size={220} />

            <p className="text-sm text-gray-500 mt-3 break-all">{qrValue}</p>

            <div className="flex justify-center gap-4 mt-6">
              <button
                onClick={handleDownload}
                className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 flex items-center gap-2"
              >
                {downloaded ? <FiCheck /> : <FiDownload />}
                {downloaded ? "Downloaded" : "Download"}
              </button>

              <button
                onClick={handleCopy}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 flex items-center gap-2"
              >
                {copied ? <FiCheck /> : <FiCopy />}
                {copied ? "Copied" : "Copy"}
              </button>
            </div>
          </div>
          <span className=" text-2xl text-gray-400 font-bold">OR</span>
          <div className="p-5 rounded-2xl flex flex-col justify-center items-center text-center w-120">
            <div className="flex items-center text-lg w-80 text-purple-700">
              <span className="text-4xl font-black text-purple-900 mt-13">
                Do not need a QR code?😃
              </span>
            </div>

            <h1 className="text-2xl font-bold text-purple-700 mt-10 capitalize h-16 flex items-center justify-center">
              Click on the button below to take the quiz..
            </h1>

            {/* Pointing hand */}
            <div className="text-6xl animate-bounce mt-9">👇</div>

            <button className="text-2xl text-white bg-purple-600 p-3 px-6 mt-4 rounded-2xl font-black hover:bg-purple-700 transition transform hover:scale-110">
              Start Quiz
            </button>
          </div>

        </div>
                  <button
            onClick={() => navigate(-1)}
            className="mt-6 text-purple-600 font-semibold hover:underline"
          >
            ← Back to quizzes
          </button>
      </div>
    </div>
  );
}
