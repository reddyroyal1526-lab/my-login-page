import { FaUser, FaLock, FaSignInAlt } from "react-icons/fa";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-700 via-purple-600 to-indigo-600">
      <div className="w-[360px] bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-center text-3xl font-bold mb-8">
          Sign In
        </h1>

        <form className="space-y-5">
          <div>
            <label className="flex items-center gap-2 mb-2 text-gray-700">
              <FaUser />
              Username
            </label>

            <input
              type="text"
              placeholder="Enter Username"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <div>
            <label className="flex items-center gap-2 mb-2 text-gray-700">
              <FaLock />
              Password
            </label>

            <input
              type="password"
              placeholder="Enter Password"
              className="w-full border border-gray-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-lg flex justify-center items-center gap-2 hover:opacity-90"
          >
            <FaSignInAlt />
            Sign In
          </button>
        </form>
      </div>
    </main>
  );
}