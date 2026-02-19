import React, { useState } from "react";

const Login = ({ handleLogin }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const submitHandler = (e) => {
    e.preventDefault();
    handleLogin(email, password);
    setEmail("");
    setPassword("");
  };

  return (
    <div className="bg-gray-950 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-sm">
        {/* Login Form Container */}
        <form
          onSubmit={(e) => {
            submitHandler(e);
          }}
          className="bg-gray-900 rounded-lg min-h-140 p-8 border border-gray-800"
        >
          {/* Title */}
          <h1 className="text-white text-3xl font-bold mb-25">Log In</h1>

          {/*Email Input */}
          <div className="mb-4 mt-5">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <img
                  className="w-5 h-5 rounded-full object-cover"
                  src="https://gimgs2.nohat.cc/thumb/f/350/svg-user-icon-picture--freesvgorg44928.jpg"
                  alt=""
                />
              </span>
              <input
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                }}
                type="email"
                placeholder="Email"
                className="w-full bg-transparent border border-rose-900 rounded-full px-12 py-3 text-gray-300 placeholder-gray-500 focus:outline-none focus:border-rose-700 transition-colors"
              />
            </div>
          </div>

          {/*Password Input */}
          <div className="mb-4">
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z"
                  />
                </svg>
              </span>
              <input
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                }}
                type="password"
                placeholder="Password"
                id="password"
                className="w-full bg-transparent border border-rose-900 rounded-full px-12 py-3 text-gray-300 placeholder-gray-500 focus:outline-none focus:border-rose-700 transition-colors pr-20"
              />
            </div>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full bg-rose-800 hover:bg-rose-700 text-white font-semibold py-3 rounded-full transition-colors cursor-pointer"
          >
            Log In
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
