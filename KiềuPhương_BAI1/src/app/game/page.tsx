"use client";

import React, { useState } from "react";
import { ChopinLoginButton } from "../ChopinLoginButton";
import "../globals.css";

type Todo = {
  id: number;
  text: string;
  done: boolean;
};

export default function TodoApp() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [input, setInput] = useState("");
  const [filter, setFilter] = useState<"all" | "active" | "completed">("all");
  const [nextId, setNextId] = useState(1);

  function addTodo(e: React.FormEvent) {
    e.preventDefault();
    if (!input.trim()) return;
    setTodos([...todos, { id: nextId, text: input.trim(), done: false }]);
    setNextId(nextId + 1);
    setInput("");
  }

  function toggleTodo(id: number) {
    setTodos(todos.map(todo => todo.id === id ? { ...todo, done: !todo.done } : todo));
  }

  function deleteTodo(id: number) {
    setTodos(todos.filter(todo => todo.id !== id));
  }

  function clearCompleted() {
    setTodos(todos.filter(todo => !todo.done));
  }

  const filteredTodos = todos.filter(todo =>
    filter === "all" ? true : filter === "active" ? !todo.done : todo.done
  );

  return (
    <div className="todo-container">
      <div className="login-bar">
        <ChopinLoginButton />
      </div>
      <h1 className="todo-title">Quản lý Công việc</h1>
      <form onSubmit={addTodo} className="todo-form">
        <input
          type="text"
          value={input}
          onChange={e => setInput(e.target.value)}
          placeholder="Thêm công việc mới..."
          className="todo-input"
        />
        <button type="submit" className="todo-btn add">Thêm</button>
      </form>
      <div className="todo-filters">
        <button onClick={() => setFilter("all")}
          className={filter === "all" ? "active" : ""}>Tất cả</button>
        <button onClick={() => setFilter("active")}
          className={filter === "active" ? "active" : ""}>Chưa xong</button>
        <button onClick={() => setFilter("completed")}
          className={filter === "completed" ? "active" : ""}>Đã xong</button>
      </div>
      <ul className="todo-list">
        {filteredTodos.length === 0 && <li>Không có công việc nào</li>}
        {filteredTodos.map(todo => (
          <li key={todo.id} className={todo.done ? "done" : ""}>
            <label>
              <input
                type="checkbox"
                checked={todo.done}
                onChange={() => toggleTodo(todo.id)}
              />
              <span>{todo.text}</span>
            </label>
            <button onClick={() => deleteTodo(todo.id)} className="todo-btn delete">Xóa</button>
          </li>
        ))}
      </ul>
      <div className="todo-actions">
        <span>{todos.filter(t => !t.done).length} công việc chưa xong</span>
        <button onClick={clearCompleted} className="todo-btn clear">Xóa đã hoàn thành</button>
      </div>
      <style jsx>{`
        .todo-container {
          max-width: 400px;
          margin: 40px auto;
          background: #fff;
          border-radius: 16px;
          box-shadow: 0 4px 24px rgba(0,0,0,0.12);
          padding: 32px 16px 24px 16px;
        }
        .login-bar {
          display: flex;
          justify-content: flex-end;
        }
        .todo-title {
          text-align: center;
          font-size: 2.2rem;
          margin-bottom: 16px;
          color: #1565c0;
        }
        .todo-form {
          display: flex;
          gap: 8px;
          margin-bottom: 16px;
        }
        .todo-input {
          flex: 1;
          padding: 8px;
          border-radius: 6px;
          border: 1px solid #bdbdbd;
          font-size: 1rem;
        }
        .todo-btn.add {
          background: #43a047;
          color: #fff;
          border: none;
          border-radius: 6px;
          padding: 8px 14px;
          cursor: pointer;
        }
        .todo-filters {
          display: flex;
          justify-content: center;
          gap: 8px;
          margin-bottom: 12px;
        }
        .todo-filters button {
          background: #e3e3e3;
          border: none;
          border-radius: 6px;
          padding: 6px 12px;
          cursor: pointer;
        }
        .todo-filters .active {
          background: #1565c0;
          color: #fff;
        }
        .todo-list {
          list-style: none;
          padding: 0;
          margin-bottom: 12px;
        }
        .todo-list li {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding: 6px 0;
          border-bottom: 1px solid #eee;
        }
        .todo-list li.done span {
          text-decoration: line-through;
          color: #888;
        }
        .todo-btn.delete {
          background: #e53935;
          color: #fff;
          border: none;
          border-radius: 6px;
          padding: 4px 10px;
          cursor: pointer;
        }
        .todo-actions {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-top: 10px;
        }
        .todo-btn.clear {
          background: #bdbdbd;
          color: #222;
          border: none;
          border-radius: 6px;
          padding: 4px 10px;
          cursor: pointer;
        }
      `}</style>
    </div>
  );
}