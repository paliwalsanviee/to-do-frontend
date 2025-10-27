// import React from "react";

// export default function TaskCard({ todo, onEdit, onDelete, onToggle }) {
//   const due = todo.dueDate ? ` • ${new Date(todo.dueDate).toLocaleDateString()}` : "";
//   return (
//     <div className={`task-card ${todo.completed ? "done" : ""}`}>
//       <div className="task-left">
//         <input type="checkbox" checked={todo.completed} onChange={onToggle} />
//         <div className="task-main">
//           <div className="task-title">{todo.title}</div>
//           <div className="task-meta">
//             <span className={`badge ${todo.priority?.toLowerCase()}`}>{todo.priority}</span>
//             <span className="due">{due}</span>
//           </div>
//         </div>
//       </div>
//       <div className="task-actions">
//         <button className="icon" onClick={onEdit}>Edit</button>
//         <button className="icon danger" onClick={onDelete}>Delete</button>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';

const TaskCard = ({
  task,
  provided,
  snapshot,
  onToggleComplete,
  onTogglePin,
  onUpdate,
  onDelete,
}) => {
  const [isEditing, setIsEditing] = useState(false);
  const [editTitle, setEditTitle] = useState(task.title);

  const handleEdit = () => {
    if (isEditing && editTitle.trim()) {
      onUpdate(task._id, { title: editTitle.trim() });
    }
    setIsEditing(!isEditing);
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      onDelete(task._id);
    }
  };

  const formatDate = (date) => {
    if (!date) return null;
    return new Date(date).toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  };

  return (
    <li
      ref={provided.innerRef}
      {...provided.draggableProps}
      {...provided.dragHandleProps}
      className={`task-item ${task.priority} ${
        task.completed ? 'completed' : ''
      } ${task.pinned ? 'pinned' : ''} ${snapshot.isDragging ? 'dragging' : ''}`}
    >
      <div className="task-header">
        <div className="task-content">
          {isEditing ? (
            <input
              type="text"
              value={editTitle}
              onChange={(e) => setEditTitle(e.target.value)}
              onBlur={handleEdit}
              onKeyPress={(e) => {
                if (e.key === 'Enter') handleEdit();
              }}
              autoFocus
            />
          ) : (
            task.title
          )}
        </div>
        <div className="task-badges">
          <span className={`badge ${task.priority}`}>{task.priority}</span>
          {task.pinned && <span className="badge pinned">📌 Pinned</span>}
        </div>
      </div>

      {task.reminder && (
        <div className="task-reminder">
          ⏰ Reminder: {formatDate(task.reminder)}
        </div>
      )}

      <div className="task-actions">
        <button
          className="task-btn btn-complete"
          onClick={() => onToggleComplete(task._id)}
        >
          {task.completed ? '↩️ Undo' : '✓ Complete'}
        </button>
        <button
          className="task-btn btn-edit"
          onClick={() => setIsEditing(!isEditing)}
        >
          ✏️ Edit
        </button>
        <button
          className="task-btn btn-pin"
          onClick={() => onTogglePin(task._id)}
        >
          {task.pinned ? '📌 Unpin' : '📌 Pin'}
        </button>
        <button className="task-btn btn-delete" onClick={handleDelete}>
          🗑️ Delete
        </button>
      </div>
    </li>
  );
};

export default TaskCard;