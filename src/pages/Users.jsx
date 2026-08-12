import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import {
  setUsers,
  addUser,
  updateUser as updateUserRedux,
  deleteUser as deleteUserRedux,
} from "../redux/slices/UserSlice";

function Users() {
  const [name, setName] = useState("");
  const [username, setusername] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  const dispatch = useDispatch();

  const users = useSelector((state) => state.users.users);

  const getUsers = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users"
      );

      const data = await response.json();

      console.log("Users:", data);

      dispatch(setUsers(data));
    } catch (error) {
      console.log(error);
    }
  };

  const getSingleUser = async (id) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      const data = await response.json();

      console.log("Single User:", data);
    } catch (error) {
      console.log(error);
    }
  };

  const createUser = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            name,
            username,
            email,
          }),
        }
      );

      const data = await response.json();

      console.log("Created User:", data);

      dispatch(addUser(data));

      setName("");
      setusername("");
      setEmail("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (user) => {
    setName(user.name);
    setusername(user.username);
    setEmail(user.email);
    setEditId(user.id);
  };

  const updateUser = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: editId,
            name,
            username,
            email,
          }),
        }
      );

      const data = await response.json();

      console.log("Updated User:", data);

      dispatch(updateUserRedux(data));

      setName("");
      setusername("");
      setEmail("");
      setEditId(null);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteUser = async (id) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`,
        {
          method: "DELETE",
        }
      );

      console.log("Delete Response:", response);

      dispatch(deleteUserRedux(id));
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUsers();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Users
          </h1>

          <p className="mt-2 text-gray-500">
            Manage users and their information
          </p>
        </div>

        <div className="mb-10 rounded-2xl bg-white p-6 shadow-md">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-900">
                {editId ? "Update User" : "Create New User"}
              </h2>

              <p className="mt-1 text-sm text-gray-500">
                {editId
                  ? "Update the selected user's information"
                  : "Add a new user to the system"}
              </p>
            </div>

            {editId && (
              <button
                onClick={() => {
                  setName("");
                  setusername("");
                  setEmail("");
                  setEditId(null);
                }}
                className="rounded-lg border border-gray-300 px-4 py-2 text-sm font-medium text-gray-600 transition hover:bg-gray-100"
              >
                Cancel
              </button>
            )}
          </div>

          <div className="grid gap-4 md:grid-cols-3">

            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setusername(e.target.value)}
              className="rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <input
              type="email"
              placeholder="Email Address"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

          </div>

          <button
            onClick={editId ? updateUser : createUser}
            className="mt-5 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-sm transition hover:bg-indigo-700 hover:shadow-md"
          >
            {editId ? "Update User" : "Create User"}
          </button>
        </div>

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            All Users
          </h2>

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            {users.length} Users
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {users.map((user) => (
            <div
              key={user.id}
              className="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="mb-5 flex items-center gap-4">

                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-indigo-100 text-xl font-bold text-indigo-600">
                  {user.name?.charAt(0)}
                </div>

                <div>
                  <h3 className="text-lg font-bold text-gray-900">
                    {user.name}
                  </h3>

                  <p className="text-sm text-gray-500">
                    @{user.username}
                  </p>
                </div>

              </div>

              <div className="space-y-3 border-t border-gray-100 pt-5">

                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">
                    Email:
                  </span>{" "}
                  {user.email}
                </p>

                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">
                    Phone:
                  </span>{" "}
                  {user.phone || "N/A"}
                </p>

                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">
                    Website:
                  </span>{" "}
                  {user.website || "N/A"}
                </p>

                <p className="text-sm text-gray-600">
                  <span className="font-semibold text-gray-900">
                    Company:
                  </span>{" "}
                  {user.company?.name || "N/A"}
                </p>

              </div>

              <div className="mt-6 grid grid-cols-2 gap-2">

                <button
                  onClick={() => getSingleUser(user.id)}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                >
                  Single
                </button>

                <button
                  onClick={() => handleEdit(user)}
                  className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-amber-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteUser(user.id)}
                  className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-600"
                >
                  Delete
                </button>

                <Link
                  to={`/users/${user.id}`}
                  className="rounded-lg bg-indigo-600 px-3 py-2 text-center text-sm font-medium text-white transition hover:bg-indigo-700"
                >
                  View Details
                </Link>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Users;