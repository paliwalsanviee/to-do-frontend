import React, { useEffect, useState } from "react";
import axios from "axios";
import TaskCard from "./TaskCard";

const API = "http://localhost:5000/api/todos";

export default function TodoList() {
  const [todos, setTodos] = useState([]);
  const [title, setTitle] = useState("");
  const [priority, setPriority] = useState("Medium");
  const [editingId, setEditingId] = useState(null);

  const fetchTodos = async () => {
    try {
      const res = await axios.get(API);
      setTodos(res.data);
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!title.trim()) return;
    try {
      const res = await axios.post(API, { title, priority });
      setTodos(prev => [res.data, ...prev]);
      setTitle("");
      setPriority("Medium");
    } catch (err) {
      console.error(err);
    }
  };

  const startEdit = (todo) => {
    setEditingId(todo._id);
    setTitle(todo.title);
    setPriority(todo.priority || "Medium");
  };

  const saveEdit = async () => {
    if (!title.trim()) return;
    try {
      const res = await axios.put(`${API}/${editingId}`, { title, priority });
      setTodos(prev => prev.map(t => (t._id === editingId ? res.data : t)));
      setEditingId(null);
      setTitle("");
      setPriority("Medium");
    } catch (err) {
      console.error(err);
    }
  };

  const deleteTodo = async (id) => {
    try {
      await axios.delete(`${API}/${id}`);
      setTodos(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error(err);
    }
  };

  const toggleComplete = async (todo) => {
    try {
      const res = await axios.put(`${API}/${todo._id}`, { completed: !todo.completed, title: todo.title, priority: todo.priority });
      setTodos(prev => prev.map(t => (t._id === todo._id ? res.data : t)));
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="panel">
      <h2>Dashboard</h2>

      <div className="add-row">
        <input
          placeholder="Add new task..."
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && (editingId ? saveEdit() : addTodo())}
        />
        <select value={priority} onChange={(e) => setPriority(e.target.value)}>
          <option>High</option>
          <option>Medium</option>
          <option>Low</option>
        </select>
        {editingId ? (
          <button className="btn" onClick={saveEdit}>Save</button>
        ) : (
          <button className="btn" onClick={addTodo}>Add</button>
        )}
      </div>

      <div className="list">
        {todos.length === 0 ? (
          <p className="empty">No tasks yet — add one ✨</p>
        ) : (
          todos.map((todo) => (
            <TaskCard
              key={todo._id}
              todo={todo}
              onEdit={() => startEdit(todo)}
              onDelete={() => deleteTodo(todo._id)}
              onToggle={() => toggleComplete(todo)}
            />
          ))
        )}
      </div>
    </div>
  );
}
