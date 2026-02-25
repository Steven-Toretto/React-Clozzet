import React from "react";
import google from "../assets/images/icons8-google-48.png";
import signup from "../assets/images/signup.png";
import { Link } from "react-router-dom";

export default function SignUp() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="flex w-full max-w-5xl bg-white rounded-lg shadow-md overflow-hidden">
        
        {/* Left side illustration */}
        <div className="hidden md:flex w-1/2 bg-gray-50 items-center justify-center p-6">
          <img
            src={signup}
            alt="Fashion Store Illustration"
            className="max-h-[500px] object-contain"
          />
        </div>

        {/* Right side signup form */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-bold text-center mb-6">Create Account</h2>
          <form className="space-y-4">
            <div className="flex gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="w-1/2 px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="w-1/2 px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
              />
            </div>

            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
            />

            <input
              type="tel"
              placeholder="Phone Number"
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
            />

            <input
              type="password"
              placeholder="Confirm Password"
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
            />

            <button
              type="button"
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
            >
              Create Account
            </button>
          </form>

          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="px-2 text-gray-500">OR</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <button className="w-full flex items-center justify-center border border-gray-300 py-2 rounded-md hover:bg-gray-50 transition">
            <img src={google} alt="Google" className="w-5 h-5 mr-2" />
            Sign Up With Google
          </button>

          <p className="text-center text-sm mt-6">
            Already Have An Account?{" "}
            <Link to="/login" className="text-green-600 font-medium hover:underline">Log In</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
