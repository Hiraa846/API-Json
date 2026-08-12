import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function TodosDetails() {
  const { id } = useParams();

  const [todo, setTodo] = useState(null);

  const getTodo = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/todos/${id}`
      );

      const data = await response.json();

      setTodo(data);

    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getTodo();
  }, []);

  if (!todo) return <h2>Loading...</h2>;

  return (
    <div>
      <h1>Todo Details</h1>

      <p><strong>ID:</strong> {todo.id}</p>

      <p><strong>User ID:</strong> {todo.userId}</p>

      <p><strong>Title:</strong> {todo.title}</p>

      <p>
        <strong>Status:</strong>{" "}
        {todo.completed ? "Completed" : "Pending"}
      </p>

      <Link to="/todos">
        <button>Back</button>
      </Link>
    </div>
  );
}

export default TodosDetails;