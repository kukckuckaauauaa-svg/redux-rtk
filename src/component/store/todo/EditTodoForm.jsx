import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { editTodo } from "../../store/Store";

export default function EditTodoForm() {
  const dispatch = useDispatch();

  const todos = useSelector((state) => state.todo.list);

  const [todoId, setTodoId] = useState("");

  const [newTitle, setNewTitle] = useState("");

  const selectedTodo = todos.find((t) => t.id === Number(todoId));

  const handleSelect = (e) => {
    const id = Number(e.target.value);
    setTodoId(id);

    const todo = todos.find((t) => t.id === id);
    if (todo) setNewTitle(todo.title);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!todoId || !newTitle.trim()) return;

    dispatch(
      editTodo({
        id: todoId,
        title: newTitle,
      })
    );

    setTodoId("");
    setNewTitle("");
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginTop: "20px" }}>
      <h3>Редактировать задачу</h3>

      <label style={{ display: "block", marginBottom: "5px" }}>
        Выберите задачу:
      </label>

      <select
        value={todoId}
        onChange={handleSelect}
        style={{ padding: "8px", width: "100%" }}
      >
        <option value="">---</option>

        {todos.map((todo) => (
          <option key={todo.id} value={todo.id}>
            {todo.title} {todo.completed ? "✔️" : ""}
          </option>
        ))}
      </select>

      {selectedTodo && (
        <div style={{ marginTop: "10px" }}>
          <label style={{ display: "block", marginBottom: "5px" }}>
            Новый текст задачи:
          </label>

          <input
            type="text"
            value={newTitle}
            onChange={(e) => setNewTitle(e.target.value)}
            style={{ padding: "8px", width: "100%" }}
          />
        </div>
      )}

      <button
        type="submit"
        disabled={!todoId || !newTitle.trim()}
        style={{
          marginTop: "15px",
          padding: "8px 16px",
          backgroundColor: "#4CAF50",
          color: "white",
          border: "none",
          cursor: !todoId || !newTitle.trim() ? "not-allowed" : "pointer",
        }}
      >
        Сохранить изменения
      </button>
    </form>
  );
}