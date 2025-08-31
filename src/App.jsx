import { useState, useEffect } from "react";
import TodoForm from "./components/TodoForm";
import TodoList from "./components/TodoList";
import { ToastContainer, toast } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

export default function App() {
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem("todos");
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem("todos", JSON.stringify(todos));
  }, [todos]);

  useEffect(() => {
    const timer = setInterval(() => {
      const now = new Date();
      todos.forEach((todo) => {
        if (todo.time && !todo.notified) {
          const todoTime = new Date(todo.time);
          if (now >= todoTime) {
            if (Notification.permission === "granted") {
              new Notification("Todo Reminder", { body: todo.text });
            }
            toast.info(`⏰ Đến giờ: ${todo.text}`);
            todo.notified = true;
          }
        }
      });
    }, 60000);
    return () => clearInterval(timer);
  }, [todos]);

  const addTodo = (text, time) => {
    setTodos([...todos, { id: Date.now(), text, time, notified: false }]);
    toast.success("✅ Thêm thành công!");
  };

  const editTodo = (id, newText, newTime) => {
    setTodos(
      todos.map((t) =>
        t.id === id ? { ...t, text: newText, time: newTime } : t
      )
    );
    toast.info("✏️ Sửa thành công!");
  };

  const deleteTodo = (id) => {
    setTodos(todos.filter((t) => t.id !== id));
    toast.error("🗑️ Xóa thành công!");
  };

  return (
    <div className="app">
      <h1>📋 Todo List</h1>
      <TodoForm onAdd={addTodo} />
      <TodoList todos={todos} onEdit={editTodo} onDelete={deleteTodo} />
      <ToastContainer />
    </div>
  );
}
