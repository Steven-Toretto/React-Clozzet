import React from "react";
import google from "../assets/images/icons8-google-48.png";
import login from "../assets/images/login.png";
import { Link } from "react-router-dom";

export default function Login() {
  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-100">
      <div className="flex w-full max-w-4xl bg-white rounded-lg shadow-md overflow-hidden">
        
        {/* Left side illustration */}
        <div className="hidden md:flex w-1/2 bg-gray-50 items-center justify-center p-6">
          <img
            src={login}
            alt="Shopping Illustration"
            className="max-h-96 object-contain"
          />
        </div>

        {/* Right side login form */}
        <div className="w-full md:w-1/2 p-8">
          <h2 className="text-2xl font-bold text-center mb-6">Sign In</h2>

          <form className="space-y-4">
            <input
              type="email"
              placeholder="Email Address"
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
            />

            <input
              type="password"
              placeholder="Password"
              className="w-full px-4 py-2 border rounded-md focus:ring-2 focus:ring-green-500 focus:outline-none"
            />

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center">
                <input type="checkbox" className="mr-2" />
                Remember Me
              </label>
              <a href="/forgot-password" className="text-green-600 hover:underline">
                Forgot Password?
              </a>
            </div>

            <button
              type="button"
              className="w-full bg-green-600 text-white py-2 rounded-md hover:bg-green-700 transition"
            >
              Sign In
            </button>
          </form>

          <div className="flex items-center my-6">
            <hr className="flex-grow border-gray-300" />
            <span className="px-2 text-gray-500">OR</span>
            <hr className="flex-grow border-gray-300" />
          </div>

          <button className="w-full flex items-center justify-center border border-gray-300 py-2 rounded-md hover:bg-gray-50 transition">
            <img src={google} alt="Google" className="w-5 h-5 mr-2" />
            Log In With Google
          </button>

          <p className="text-center text-sm mt-6">
            Don’t Have An Account Yet?{" "}
            
            <Link to="/signup" className="text-green-600 font-medium hover:underline">Sign Up Free</Link>
          </p>
        </div>
      </div>
    </div>
  );
}
