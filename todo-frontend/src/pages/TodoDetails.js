import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSearchParams, Link } from "react-router-dom";

function TodoDetails() {
  const [searchParams] = useSearchParams();
  const [todo, setTodo] = useState(null);

  const id = searchParams.get("id");

  useEffect(() => {
    if (id) {
      axios
        .get(`http://localhost:5000/todos/${id}`)
        .then((res) => setTodo(res.data))
        .catch((err) => console.log(err));
    }
  }, [id]);

  if (!todo) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo Details</h2>

      <p><strong>ID:</strong> {todo.id}</p>
      <p><strong>Title:</strong> {todo.title}</p>
      <p><strong>Description:</strong> {todo.description}</p>
      <p><strong>Status:</strong> {todo.completed ? "Completed" : "Pending"}</p>

      <br />

      <Link to="/">⬅ Back to Todo List</Link>
    </div>
  );
}

export default TodoDetails;