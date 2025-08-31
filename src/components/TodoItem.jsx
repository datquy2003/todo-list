import { useState } from "react";

export default function TodoItem({ todo, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [newText, setNewText] = useState(todo.text);
  const [newTime, setNewTime] = useState(todo.time);

  const handleSave = () => {
    onEdit(todo.id, newText, newTime);
    setIsEditing(false);
  };

  return (
    <div className="todo-item">
      {isEditing ? (
        <>
          <input value={newText} onChange={(e) => setNewText(e.target.value)} />
          <input
            type="datetime-local"
            value={newTime}
            onChange={(e) => setNewTime(e.target.value)}
          />
          <button onClick={handleSave}>Lưu</button>
        </>
      ) : (
        <>
          <span>{todo.text}</span>
          {todo.time && <small>⏰ {todo.time}</small>}
          <button onClick={() => setIsEditing(true)}>Sửa</button>
          <button onClick={() => onDelete(todo.id)}>Xóa</button>
        </>
      )}
    </div>
  );
}
