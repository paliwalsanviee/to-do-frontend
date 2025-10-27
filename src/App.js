// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
// import './App.css';
// import TaskCard from './components/TaskCard';

// function App() {
//   const [tasks, setTasks] = useState([]);
//   const [filteredTasks, setFilteredTasks] = useState([]);
//   const [taskInput, setTaskInput] = useState('');
//   const [priority, setPriority] = useState('medium');
//   const [reminder, setReminder] = useState('');
//   const [filter, setFilter] = useState('all');
//   const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   // API Base URL
//   const API_URL = '/api/tasks';

//   // Load tasks on component mount
//   useEffect(() => {
//     fetchTasks();
//   }, []);

//   // Apply theme
//   useEffect(() => {
//     document.documentElement.setAttribute('data-theme', theme);
//     localStorage.setItem('theme', theme);
//   }, [theme]);

//   // Filter tasks whenever tasks or filter changes
//   useEffect(() => {
//     filterTasksHandler();
//   }, [tasks, filter]);

//   // Fetch all tasks from backend
//   const fetchTasks = async () => {
//     try {
//       setLoading(true);
//       const response = await axios.get(API_URL);
//       setTasks(response.data.data || []);
//       setError('');
//     } catch (err) {
//       setError('Failed to load tasks. Please check if the server is running.');
//       console.error('Error fetching tasks:', err);
//     } finally {
//       setLoading(false);
//     }
//   };

//   // Add new task
//   const addTask = async (e) => {
//     e.preventDefault();
//     if (!taskInput.trim()) return;

//     try {
//       const newTask = {
//         title: taskInput.trim(),
//         priority,
//         reminder: reminder || null,
//       };

//       const response = await axios.post(API_URL, newTask);
//       setTasks([...tasks, response.data.data]);
      
//       // Reset form
//       setTaskInput('');
//       setPriority('medium');
//       setReminder('');
//       setError('');
//     } catch (err) {
//       setError('Failed to add task');
//       console.error('Error adding task:', err);
//     }
//   };

//   // Update task
//   const updateTask = async (id, updates) => {
//     try {
//       const response = await axios.put(`${API_URL}/${id}`, updates);
//       setTasks(tasks.map((task) => (task._id === id ? response.data.data : task)));
//       setError('');
//     } catch (err) {
//       setError('Failed to update task');
//       console.error('Error updating task:', err);
//     }
//   };

//   // Delete task
//   const deleteTask = async (id) => {
//     try {
//       await axios.delete(`${API_URL}/${id}`);
//       setTasks(tasks.filter((task) => task._id !== id));
//       setError('');
//     } catch (err) {
//       setError('Failed to delete task');
//       console.error('Error deleting task:', err);
//     }
//   };

//   // Toggle complete status
//   const toggleComplete = (id) => {
//     const task = tasks.find((t) => t._id === id);
//     updateTask(id, { completed: !task.completed });
//   };

//   // Toggle pin status
//   const togglePin = (id) => {
//     const task = tasks.find((t) => t._id === id);
//     updateTask(id, { pinned: !task.pinned });
//   };

//   // Clear all completed tasks
//   const clearCompleted = async () => {
//     if (window.confirm('Are you sure you want to delete all completed tasks?')) {
//       try {
//         await axios.delete(`${API_URL}/completed/all`);
//         fetchTasks();
//         setError('');
//       } catch (err) {
//         setError('Failed to clear completed tasks');
//         console.error('Error clearing completed tasks:', err);
//       }
//     }
//   };

//   // Filter tasks based on selected filter
//   const filterTasksHandler = () => {
//     let filtered = [...tasks];

//     switch (filter) {
//       case 'active':
//         filtered = filtered.filter((task) => !task.completed);
//         break;
//       case 'completed':
//         filtered = filtered.filter((task) => task.completed);
//         break;
//       case 'low':
//         filtered = filtered.filter((task) => task.priority === 'low');
//         break;
//       case 'medium':
//         filtered = filtered.filter((task) => task.priority === 'medium');
//         break;
//       case 'high':
//         filtered = filtered.filter((task) => task.priority === 'high');
//         break;
//       default:
//         break;
//     }

//     setFilteredTasks(filtered);
//   };

//   // Handle drag and drop
//   const handleDragEnd = async (result) => {
//     if (!result.destination) return;

//     const items = Array.from(filteredTasks);
//     const [reorderedItem] = items.splice(result.source.index, 1);
//     items.splice(result.destination.index, 0, reorderedItem);

//     // Update order property
//     const updatedItems = items.map((item, index) => ({
//       ...item,
//       order: index,
//     }));

//     setFilteredTasks(updatedItems);

//     try {
//       const reorderData = updatedItems.map((item, index) => ({
//         id: item._id,
//         order: index,
//       }));

//       await axios.put(`${API_URL}/reorder/bulk`, { tasks: reorderData });
//       fetchTasks();
//     } catch (err) {
//       console.error('Error reordering tasks:', err);
//       fetchTasks(); // Revert on error
//     }
//   };

//   // Toggle theme
//   const toggleTheme = () => {
//     setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
//   };

//   // Calculate progress
//   const totalTasks = tasks.length;
//   const completedTasks = tasks.filter((task) => task.completed).length;
//   const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

//   return (
//     <div className="app">
//       <div className="container">
//         {/* Header */}
//         <header>
//           <h1>📝 My To-Do List</h1>
//           <p className="subtitle">MERN Stack Application</p>
//         </header>

//         {/* Error Message */}
//         {error && (
//           <div className="error-message">
//             ⚠️ {error}
//           </div>
//         )}

//         {/* Task Form */}
//         <div className="controls">
//           <form onSubmit={addTask}>
//             <div className="input-group">
//               <input
//                 type="text"
//                 placeholder="Enter a new task..."
//                 value={taskInput}
//                 onChange={(e) => setTaskInput(e.target.value)}
//                 className="task-input"
//               />
//               <select
//                 value={priority}
//                 onChange={(e) => setPriority(e.target.value)}
//                 className="priority-select"
//               >
//                 <option value="low">Low Priority</option>
//                 <option value="medium">Medium Priority</option>
//                 <option value="high">High Priority</option>
//               </select>
//               <button type="submit" className="btn-add">
//                 Add Task
//               </button>
//             </div>
//             <div className="input-group">
//               <input
//                 type="datetime-local"
//                 value={reminder}
//                 onChange={(e) => setReminder(e.target.value)}
//                 className="reminder-input"
//               />
//             </div>
//           </form>
//         </div>

//         {/* Progress Bar */}
//         <div className="progress-section">
//           <div className="progress-text">
//             <span>
//               {completedTasks} of {totalTasks} tasks completed
//             </span>
//           </div>
//           <div className="progress-bar-container">
//             <div
//               className="progress-bar"
//               style={{ width: `${progress}%` }}
//             >
//               {progress > 0 && `${Math.round(progress)}%`}
//             </div>
//           </div>
//         </div>

//         {/* Filter Controls */}
//         <div className="controls filter-controls">
//           <div className="filter-group">
//             <select
//               value={filter}
//               onChange={(e) => setFilter(e.target.value)}
//               className="filter-select"
//             >
//               <option value="all">All Tasks</option>
//               <option value="active">Active</option>
//               <option value="completed">Completed</option>
//               <option value="low">Low Priority</option>
//               <option value="medium">Medium Priority</option>
//               <option value="high">High Priority</option>
//             </select>
//             <button className="btn-secondary" onClick={clearCompleted}>
//               Clear Completed
//             </button>
//           </div>
//           <button className="theme-toggle" onClick={toggleTheme}>
//             <span>{theme === 'light' ? '🌙' : '☀️'}</span>
//             <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
//           </button>
//         </div>

//         {/* Task List */}
//         {loading ? (
//           <div className="loading">Loading tasks...</div>
//         ) : filteredTasks.length === 0 ? (
//           <div className="empty-state">
//             <h3>No tasks found</h3>
//             <p>Add a new task to get started!</p>
//           </div>
//         ) : (
//           <DragDropContext onDragEnd={handleDragEnd}>
//             <Droppable droppableId="tasks">
//               {(provided) => (
//                 <ul
//                   className="task-list"
//                   {...provided.droppableProps}
//                   ref={provided.innerRef}
//                 >
//                   {filteredTasks.map((task, index) => (
//                     <Draggable
//                       key={task._id}
//                       draggableId={task._id}
//                       index={index}
//                     >
//                       {(provided, snapshot) => (
//                         <TaskCard
//                           task={task}
//                           provided={provided}
//                           snapshot={snapshot}
//                           onToggleComplete={toggleComplete}
//                           onTogglePin={togglePin}
//                           onUpdate={updateTask}
//                           onDelete={deleteTask}
//                         />
//                       )}
//                     </Draggable>
//                   ))}
//                   {provided.placeholder}
//                 </ul>
//               )}
//             </Droppable>
//           </DragDropContext>
//         )}
//       </div>
//     </div>
//   );
// }

// export default App;

import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import './App.css';
import TaskCard from './components/TaskCard';

function App() {
  const [tasks, setTasks] = useState([]);
  const [filteredTasks, setFilteredTasks] = useState([]);
  const [taskInput, setTaskInput] = useState('');
  const [priority, setPriority] = useState('medium');
  const [reminder, setReminder] = useState('');
  const [filter, setFilter] = useState('all');
  const [theme, setTheme] = useState(() => localStorage.getItem('theme') || 'light');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  // API Base URL - Use environment variable for deployment
  const API_URL = process.env.REACT_APP_API_URL || 'http://localhost:5001/api/tasks';

  // Load tasks on component mount
  useEffect(() => {
    fetchTasks();
  }, []);

  // Apply theme
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Filter tasks whenever tasks or filter changes
  useEffect(() => {
    filterTasksHandler();
  }, [tasks, filter]);

  // Fetch all tasks from backend
  const fetchTasks = async () => {
    try {
      setLoading(true);
      const response = await axios.get(API_URL);
      setTasks(response.data.data || []);
      setError('');
    } catch (err) {
      setError('Failed to load tasks. Please check if the server is running.');
      console.error('Error fetching tasks:', err);
    } finally {
      setLoading(false);
    }
  };

  // Add new task
  const addTask = async (e) => {
    e.preventDefault();
    if (!taskInput.trim()) return;

    try {
      const newTask = {
        title: taskInput.trim(),
        priority,
        reminder: reminder || null,
      };

      const response = await axios.post(API_URL, newTask);
      setTasks([...tasks, response.data.data]);
      
      // Reset form
      setTaskInput('');
      setPriority('medium');
      setReminder('');
      setError('');
    } catch (err) {
      setError('Failed to add task');
      console.error('Error adding task:', err);
    }
  };

  // Update task
  const updateTask = async (id, updates) => {
    try {
      const response = await axios.put(`${API_URL}/${id}`, updates);
      setTasks(tasks.map((task) => (task._id === id ? response.data.data : task)));
      setError('');
    } catch (err) {
      setError('Failed to update task');
      console.error('Error updating task:', err);
    }
  };

  // Delete task
  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setTasks(tasks.filter((task) => task._id !== id));
      setError('');
    } catch (err) {
      setError('Failed to delete task');
      console.error('Error deleting task:', err);
    }
  };

  // Toggle complete status
  const toggleComplete = (id) => {
    const task = tasks.find((t) => t._id === id);
    updateTask(id, { completed: !task.completed });
  };

  // Toggle pin status
  const togglePin = (id) => {
    const task = tasks.find((t) => t._id === id);
    updateTask(id, { pinned: !task.pinned });
  };

  // Clear all completed tasks
  const clearCompleted = async () => {
    if (window.confirm('Are you sure you want to delete all completed tasks?')) {
      try {
        await axios.delete(`${API_URL}/completed/all`);
        fetchTasks();
        setError('');
      } catch (err) {
        setError('Failed to clear completed tasks');
        console.error('Error clearing completed tasks:', err);
      }
    }
  };

  // Filter tasks based on selected filter
  const filterTasksHandler = () => {
    let filtered = [...tasks];

    switch (filter) {
      case 'active':
        filtered = filtered.filter((task) => !task.completed);
        break;
      case 'completed':
        filtered = filtered.filter((task) => task.completed);
        break;
      case 'low':
        filtered = filtered.filter((task) => task.priority === 'low');
        break;
      case 'medium':
        filtered = filtered.filter((task) => task.priority === 'medium');
        break;
      case 'high':
        filtered = filtered.filter((task) => task.priority === 'high');
        break;
      default:
        break;
    }

    setFilteredTasks(filtered);
  };

  // Handle drag and drop
  const handleDragEnd = async (result) => {
    if (!result.destination) return;

    const items = Array.from(filteredTasks);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update order property
    const updatedItems = items.map((item, index) => ({
      ...item,
      order: index,
    }));

    setFilteredTasks(updatedItems);

    try {
      const reorderData = updatedItems.map((item, index) => ({
        id: item._id,
        order: index,
      }));

      await axios.put(`${API_URL}/reorder/bulk`, { tasks: reorderData });
      fetchTasks();
    } catch (err) {
      console.error('Error reordering tasks:', err);
      fetchTasks(); // Revert on error
    }
  };

  // Toggle theme
  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'));
  };

  // Calculate progress
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((task) => task.completed).length;
  const progress = totalTasks > 0 ? (completedTasks / totalTasks) * 100 : 0;

  return (
    <div className="app">
      <div className="container">
        {/* Header */}
        <header>
          <h1>📝 My To-Do List</h1>
          <p className="subtitle">MERN Stack Application</p>
        </header>

        {/* Error Message */}
        {error && (
          <div className="error-message">
            ⚠️ {error}
          </div>
        )}

        {/* Task Form */}
        <div className="controls">
          <form onSubmit={addTask}>
            <div className="input-group">
              <input
                type="text"
                placeholder="Enter a new task..."
                value={taskInput}
                onChange={(e) => setTaskInput(e.target.value)}
                className="task-input"
              />
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value)}
                className="priority-select"
              >
                <option value="low">Low Priority</option>
                <option value="medium">Medium Priority</option>
                <option value="high">High Priority</option>
              </select>
              <button type="submit" className="btn-add">
                Add Task
              </button>
            </div>
            <div className="input-group">
              <input
                type="datetime-local"
                value={reminder}
                onChange={(e) => setReminder(e.target.value)}
                className="reminder-input"
              />
            </div>
          </form>
        </div>

        {/* Progress Bar */}
        <div className="progress-section">
          <div className="progress-text">
            <span>
              {completedTasks} of {totalTasks} tasks completed
            </span>
          </div>
          <div className="progress-bar-container">
            <div
              className="progress-bar"
              style={{ width: `${progress}%` }}
            >
              {progress > 0 && `${Math.round(progress)}%`}
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="controls filter-controls">
          <div className="filter-group">
            <select
              value={filter}
              onChange={(e) => setFilter(e.target.value)}
              className="filter-select"
            >
              <option value="all">All Tasks</option>
              <option value="active">Active</option>
              <option value="completed">Completed</option>
              <option value="low">Low Priority</option>
              <option value="medium">Medium Priority</option>
              <option value="high">High Priority</option>
            </select>
            <button className="btn-secondary" onClick={clearCompleted}>
              Clear Completed
            </button>
          </div>
          <button className="theme-toggle" onClick={toggleTheme}>
            <span>{theme === 'light' ? '🌙' : '☀️'}</span>
            <span>{theme === 'light' ? 'Dark Mode' : 'Light Mode'}</span>
          </button>
        </div>

        {/* Task List */}
        {loading ? (
          <div className="loading">Loading tasks...</div>
        ) : filteredTasks.length === 0 ? (
          <div className="empty-state">
            <h3>No tasks found</h3>
            <p>Add a new task to get started!</p>
          </div>
        ) : (
          <DragDropContext onDragEnd={handleDragEnd}>
            <Droppable droppableId="tasks">
              {(provided) => (
                <ul
                  className="task-list"
                  {...provided.droppableProps}
                  ref={provided.innerRef}
                >
                  {filteredTasks.map((task, index) => (
                    <Draggable
                      key={task._id}
                      draggableId={task._id}
                      index={index}
                    >
                      {(provided, snapshot) => (
                        <TaskCard
                          task={task}
                          provided={provided}
                          snapshot={snapshot}
                          onToggleComplete={toggleComplete}
                          onTogglePin={togglePin}
                          onUpdate={updateTask}
                          onDelete={deleteTask}
                        />
                      )}
                    </Draggable>
                  ))}
                  {provided.placeholder}
                </ul>
              )}
            </Droppable>
          </DragDropContext>
        )}
      </div>
    </div>
  );
}

export default App;