import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Todos() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [completed, setCompleted] = useState(false);
  const [editId, setEditId] = useState(null);

  const getTodos = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos"
      );

      const data = await response.json();

      setTodos(data.slice(0, 20));
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const getSingleTodo = async (id) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${id}`
      );

      const data = await response.json();

      console.log("Single Todo:", data);
    } catch (error) {
      console.log(error);
    }
  };

  const createTodo = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/todos",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            completed,
            userId: 1,
          }),
        }
      );

      const data = await response.json();

      console.log("Created:", data);

      setTodos((prev) => [data, ...prev]);

      setTitle("");
      setCompleted(false);
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (todo) => {
    setTitle(todo.title);
    setCompleted(todo.completed);
    setEditId(todo.id);
  };

  const updateTodo = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: editId,
            title,
            completed,
            userId: 1,
          }),
        }
      );

      const data = await response.json();

      console.log("Updated:", data);

      setTodos((prev) =>
        prev.map((todo) =>
          todo.id === editId
            ? { ...todo, ...data }
            : todo
        )
      );

      setTitle("");
      setCompleted(false);
      setEditId(null);
    } catch (error) {
      console.log(error);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await fetch(
        `https://jsonplaceholder.typicode.com/todos/${id}`,
        {
          method: "DELETE",
        }
      );

      setTodos((prev) =>
        prev.filter((todo) => todo.id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTodos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Todos
          </h1>

          <p className="mt-2 text-gray-500">
            Create and manage your daily tasks
          </p>
        </div>

        <div className="mb-10 rounded-2xl bg-white p-6 shadow-md">

          <h2 className="mb-6 text-2xl font-bold text-gray-900">
            {editId ? "Update Todo" : "Create Todo"}
          </h2>

          <div className="flex flex-col gap-4 md:flex-row">

            <input
              type="text"
              placeholder="Enter Todo"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="flex-1 rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-gray-200 px-5 py-3 text-sm font-medium text-gray-700">
              <input
                type="checkbox"
                checked={completed}
                onChange={(e) =>
                  setCompleted(e.target.checked)
                }
                className="h-5 w-5 accent-indigo-600"
              />

              Completed
            </label>

            <button
              onClick={editId ? updateTodo : createTodo}
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              {editId ? "Update Todo" : "Create Todo"}
            </button>

            {editId && (
              <button
                onClick={() => {
                  setTitle("");
                  setCompleted(false);
                  setEditId(null);
                }}
                className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-600 transition hover:bg-gray-100"
              >
                Cancel
              </button>
            )}

          </div>
        </div>

        <div className="mb-6 flex items-center justify-between">

          <h2 className="text-2xl font-bold text-gray-900">
            All Todos
          </h2>

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
            {todos.length} Tasks
          </span>

        </div>

        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">

          {todos.map((todo) => (
            <div
              key={todo.id}
              className="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="mb-4 flex items-center justify-between">

                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
                  Todo #{todo.id}
                </span>

                <span
                  className={`rounded-full px-3 py-1 text-xs font-semibold ${
                    todo.completed
                      ? "bg-green-100 text-green-600"
                      : "bg-yellow-100 text-yellow-600"
                  }`}
                >
                  {todo.completed ? "Completed" : "Pending"}
                </span>

              </div>

              <h3 className="mb-6 min-h-14 text-lg font-bold capitalize leading-7 text-gray-900">
                {todo.title}
              </h3>

              <div className="grid grid-cols-2 gap-2">

                <button
                  onClick={() => getSingleTodo(todo.id)}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                >
                  Single
                </button>

                <button
                  onClick={() => handleEdit(todo)}
                  className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-amber-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => deleteTodo(todo.id)}
                  className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-600"
                >
                  Delete
                </button>

                <Link
                  to={`/todos/${todo.id}`}
                  className="rounded-lg bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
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

export default Todos;