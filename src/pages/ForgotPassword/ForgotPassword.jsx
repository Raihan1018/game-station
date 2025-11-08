import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";

const ForgotPassword = () => {
  const location = useLocation();
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (location.state?.email) {
      setEmail(location.state.email);
    }
  }, [location.state]);

  const handleReset = (e) => {
    e.preventDefault();
    // Redirect to Gmail
    window.open("https://mail.google.com/mail/u/0/#inbox", "_blank");
  };

  return (
    <div className="flex justify-center items-center min-h-screen bg-base-200">
      <div className="card w-full max-w-md bg-base-300 shadow-xl p-6 border border-green-500/20">
        <h1 className="text-2xl font-bold text-center text-green-400 mb-6">
          Reset Password
        </h1>
        <form onSubmit={handleReset} className="space-y-4">
          <div className="form-control">
            <label className="label">
              <span className="text-gray-300 font-medium">Email</span>
            </label>
            <input
              type="email"
              name="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="input input-bordered w-full bg-base-200 text-gray-100 border-gray-600 focus:border-green-500 focus:outline-none"
            />
          </div>

          <div className="form-control mt-6">
            <button
              type="submit"
              className="btn bg-green-500 text-black font-semibold w-full"
            >
              Reset Password
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ForgotPassword;
