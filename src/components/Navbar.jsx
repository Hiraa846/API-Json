import { Link } from "react-router-dom";

function Navbar() {
  return (
    <nav className="w-full bg-gray-900 px-8 py-4 shadow-lg">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        
        <Link
          to="/"
          className="text-2xl font-bold text-white"
        >
          JSONAPI
        </Link>

        <div className="flex items-center gap-3">
          <Link
            to="/"
            className="rounded-lg px-4 py-2 text-white transition hover:bg-white hover:text-gray-900"
          >
            Home
          </Link>

          <Link
            to="/users"
            className="rounded-lg px-4 py-2 text-white transition hover:bg-white hover:text-gray-900"
          >
            Users
          </Link>

          <Link
            to="/photos"
            className="rounded-lg px-4 py-2 text-white transition hover:bg-white hover:text-gray-900"
          >
            Photos
          </Link>

          <Link
            to="/posts"
            className="rounded-lg px-4 py-2 text-white transition hover:bg-white hover:text-gray-900"
          >
            Posts
          </Link>

          <Link
            to="/albums"
            className="rounded-lg px-4 py-2 text-white transition hover:bg-white hover:text-gray-900"
          >
            Albums
          </Link>

          <Link
            to="/todos"
            className="rounded-lg px-4 py-2 text-white transition hover:bg-white hover:text-gray-900"
          >
            Todos
          </Link>

          <Link
            to="/comments"
            className="rounded-lg px-4 py-2 text-white transition hover:bg-white hover:text-gray-900"
          >
            Comments
          </Link>

          <Link
            to="/product"
            className="rounded-lg px-4 py-2 text-white transition hover:bg-white hover:text-gray-900"
          >
            Products
          </Link>

          <Link
            to="/login"
            className="rounded-lg bg-blue-600 px-4 py-2 text-white transition hover:bg-blue-700"
          >
            Login
          </Link>

          <Link
            to="/profile"
            className="rounded-lg bg-gray-700 px-4 py-2 text-white transition hover:bg-gray-600"
          >
            Profile
          </Link>
        </div>

      </div>
    </nav>
  );
}

export default Navbar;