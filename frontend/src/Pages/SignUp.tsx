import Logo from "../Components/Header/logo";
import { Link } from "react-router-dom";
import { useState } from "react";
import { FiEye, FiEyeOff } from "react-icons/fi";

export default function SignUp() {
  const [viewPassword, setViewPassword] = useState(false);
  const [viewConfirmPassword, setViewConfirmPassword] = useState(false);

  return (
    <div className="flex h-screen overflow-hidden">
      {/* LEFT SIDE IMAGE */}
      <div className="hidden md:block md:w-1/2">
        <img
          src="/side-img1.png"
          alt="Person programming"
          className="w-full h-full object-cover"
        />
      </div>

      {/* RIGHT SIDE FORM */}
      <div className="flex flex-col w-full md:w-1/2 bg-white px-10 md:px-20">
        {/* LOGO */}
        <div className="pt-8">
          <Logo />
        </div>

        {/* CENTERED FORM */}
        <div className="flex flex-1 items-center justify-center">
          <div className="w-full max-w-md">
            <h1 className="text-black text-3xl md:text-4xl font-bold mb-2 text-center">
              Create an account
            </h1>

            <p className="text-2xl text-blue-900 font-bold text-center">
              Welcome, Genius!
            </p>

            <p className="text-gray-500 italic font-semibold mb-8 text-center">
              Enter your information to Sign up..
            </p>

            <form className="flex flex-col gap-4">
              {/* USERNAME / EMAIL */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-sm text-gray-700">
                  Create a username
                </label>
                <input
                  type="text"
                  placeholder="Enter a username..."
                  className="border border-gray-300 rounded-lg px-4 py-2 placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              {/*EMAIL */}
              <div className="flex flex-col gap-2">
                <label className="font-semibold text-sm text-gray-700">
                  Enter your email
                </label>
                <input
                  type="text"
                  placeholder="Enter your email..."
                  className="border border-gray-300 rounded-lg px-4 py-2 placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                />
              </div>

              {/* PASSWORD */}
              <div className="flex flex-col gap-1">
                <label className="font-semibold text-sm text-gray-700">
                  Create Password
                </label>
                <div className="relative">
                  <input
                    type={viewPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                  <button
                    type="button"
                    onClick={() => setViewPassword(!viewPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {viewPassword ? <FiEye /> : <FiEyeOff />}
                  </button>
                </div>
              </div>

              {/* CONFIRM PASSWORD */}
              <div className="flex flex-col gap-1">
                <label className="font-semibold text-sm text-gray-700">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    type={viewConfirmPassword ? "text" : "password"}
                    placeholder="Confirm your password"
                    className="w-full border border-gray-300 rounded-lg px-4 py-2 pr-10 placeholder:text-sm focus:outline-none focus:ring-2 focus:ring-green-400"
                  />
                  <button
                    type="button"
                    onClick={() => setViewConfirmPassword(!viewConfirmPassword)}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-700"
                  >
                    {viewConfirmPassword ? <FiEye /> : <FiEyeOff />}
                  </button>
                </div>
              </div>

              {/* SIGN UP BUTTON */}
              <div className="flex justify-center mt-3">
                <Link to={"/SelectQuiz"}>
                  <button className="justify-center w-20 bg-green-500 text-white font-bold py-3 rounded-lg hover:bg-green-600 shadow-lg hover:shadow-xl transition mt-3">
                    Sign Up
                  </button>
                </Link>
              </div>

              {/* LOGIN LINK */}
              <p className="font-semibold text-sm text-gray-700 mt-3 text-center">
                Already have an account?{" "}
                <span className="text-blue-500 underline">
                  <Link to="/Login">Sign In</Link>
                </span>
              </p>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
