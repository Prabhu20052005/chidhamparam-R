
import React, { useState } from 'react';
import { BookPenIcon, EyeIcon, EyeOffIcon } from './icons/GeneralIcons';

interface LoginProps {
  onLogin: () => void;
}

const Login: React.FC<LoginProps> = ({ onLogin }) => {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div className="flex items-center justify-center min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-4 animate-gradient-x">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
            <div className="inline-flex items-center justify-center bg-white p-4 rounded-full shadow-lg">
                <BookPenIcon className="w-12 h-12 text-purple-600" />
            </div>
            <h1 className="text-4xl font-bold text-white mt-4 tracking-tight">Question Bank System</h1>
            <p className="text-purple-200">Centralized & AI-Powered</p>
        </div>
        <div className="bg-white/90 backdrop-blur-sm rounded-2xl shadow-2xl p-8">
          <form onSubmit={(e) => { e.preventDefault(); onLogin(); }}>
            <div className="mb-4">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="username">
                Username / Email
              </label>
              <input
                className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500"
                id="username"
                type="text"
                placeholder="staff@example.com"
                defaultValue="staff@example.com"
              />
            </div>
            <div className="mb-6 relative">
              <label className="block text-gray-700 text-sm font-bold mb-2" htmlFor="password">
                Password
              </label>
              <input
                className="shadow-sm appearance-none border rounded-lg w-full py-3 px-4 text-gray-700 mb-3 leading-tight focus:outline-none focus:ring-2 focus:ring-purple-500"
                id="password"
                type={showPassword ? 'text' : 'password'}
                placeholder="******************"
                defaultValue="password123"
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 top-7 pr-3 flex items-center text-sm leading-5"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <EyeOffIcon className="h-5 w-5 text-gray-500" /> : <EyeIcon className="h-5 w-5 text-gray-500" />}
              </button>
            </div>
            <div className="flex flex-col space-y-4">
              <button
                className="bg-purple-600 hover:bg-purple-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-transform transform hover:scale-105"
                type="submit"
              >
                Login as Staff
              </button>
               <button
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-4 rounded-lg focus:outline-none focus:shadow-outline transition-transform transform hover:scale-105"
                type="submit"
              >
                Login as Admin
              </button>
            </div>
          </form>
          <p className="text-center text-gray-500 text-xs mt-6">
            Don't have an account? <a href="#" className="text-purple-600 hover:text-purple-800">Create Account</a>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Login;
