<!-- # Getting Started with Create React App

This project was bootstrapped with [Create React App](https://github.com/facebook/create-react-app).

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.\
Open [http://localhost:3000](http://localhost:3000) to view it in your browser.

The page will reload when you make changes.\
You may also see any lint errors in the console.

### `npm test`

Launches the test runner in the interactive watch mode.\
See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.

### `npm run build`

Builds the app for production to the `build` folder.\
It correctly bundles React in production mode and optimizes the build for the best performance.

The build is minified and the filenames include the hashes.\
Your app is ready to be deployed!

See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

### `npm run eject`

**Note: this is a one-way operation. Once you `eject`, you can't go back!**

If you aren't satisfied with the build tool and configuration choices, you can `eject` at any time. This command will remove the single build dependency from your project.

Instead, it will copy all the configuration files and the transitive dependencies (webpack, Babel, ESLint, etc) right into your project so you have full control over them. All of the commands except `eject` will still work, but they will point to the copied scripts so you can tweak them. At this point you're on your own.

You don't have to ever use `eject`. The curated feature set is suitable for small and middle deployments, and you shouldn't feel obligated to use this feature. However we understand that this tool wouldn't be useful if you couldn't customize it when you are ready for it.

## Learn More

You can learn more in the [Create React App documentation](https://facebook.github.io/create-react-app/docs/getting-started).

To learn React, check out the [React documentation](https://reactjs.org/).

### Code Splitting

This section has moved here: [https://facebook.github.io/create-react-app/docs/code-splitting](https://facebook.github.io/create-react-app/docs/code-splitting)

### Analyzing the Bundle Size

This section has moved here: [https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size](https://facebook.github.io/create-react-app/docs/analyzing-the-bundle-size)

### Making a Progressive Web App

This section has moved here: [https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app](https://facebook.github.io/create-react-app/docs/making-a-progressive-web-app)

### Advanced Configuration

This section has moved here: [https://facebook.github.io/create-react-app/docs/advanced-configuration](https://facebook.github.io/create-react-app/docs/advanced-configuration)

### Deployment

This section has moved here: [https://facebook.github.io/create-react-app/docs/deployment](https://facebook.github.io/create-react-app/docs/deployment)

### `npm run build` fails to minify

This section has moved here: [https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify](https://facebook.github.io/create-react-app/docs/troubleshooting#npm-run-build-fails-to-minify) -->

# 📝 MERN Stack To-Do List Application

A feature-rich, full-stack to-do list application built with MongoDB, Express.js, React, and Node.js.

## ✨ Features

- ✅ **Add, Edit, Delete Tasks** - Full CRUD operations
- 🎯 **Priority Levels** - Low, Medium, High priority tasks
- 📌 **Pin/Unpin Tasks** - Keep important tasks at the top
- ✔️ **Mark as Completed** - Track your progress
- 🗑️ **Clear Completed Tasks** - Bulk delete completed tasks
- 🔄 **Drag & Drop Reordering** - Organize tasks with drag and drop
- 🔍 **Filter by Priority** - View tasks by priority level
- ⏰ **Set Reminders** - Add date/time reminders to tasks
- 🌓 **Light/Dark Theme** - Toggle between themes
- 📊 **Progress Bar** - Visual progress tracking
- 💾 **MongoDB Persistence** - Data saved to database
- 📱 **Responsive Design** - Works on all devices
- 🎨 **Hover Animations** - Smooth UI interactions
- 🎨 **Priority-Based Colors** - Color-coded task priorities

## 🛠️ Tech Stack

### Frontend
- React 18
- Axios (API calls)
- React Beautiful DnD (Drag & Drop)
- CSS3 (Animations & Responsive Design)

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- CORS enabled

## 📁 Project Structure

```
To-Do list/
├── frontend/              # React Frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   ├── App.js        # Main application logic
│   │   ├── App.css       # Styles
│   │   └── index.js      # Entry point
│   └── package.json
│
├── backend/              # Node.js Backend
│   ├── models/          # Mongoose models
│   ├── routes/          # Express routes
│   ├── controllers/     # Route controllers
│   ├── config/          # Database configuration
│   ├── server.js        # Express server
│   └── package.json
│
└── README.md
```

## 🚀 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local or MongoDB Atlas)
- npm or yarn

### 1. Clone the Repository
```bash
git clone <your-repo-url>
cd To-Do\ list
```

### 2. Setup Backend

```bash
# Navigate to backend folder
cd backend

# Install dependencies
npm install

# Create .env file
# Add: PORT=5000
#      MONGODB_URI=mongodb://localhost:27017/todolist

# Start the backend server
npm run dev
```

The backend will run on `http://localhost:5000`

### 3. Setup Frontend

```bash
# Open a new terminal
# Navigate to frontend folder
cd frontend

# Install dependencies
npm install

# Start the frontend
npm start
```

The frontend will run on `http://localhost:3000`

## 🗄️ MongoDB Setup

### Option 1: Local MongoDB
1. Install MongoDB on your system
2. Start MongoDB service
3. Use connection string: `mongodb://localhost:27017/todolist`

### Option 2: MongoDB Atlas (Cloud)
1. Create account at [MongoDB Atlas](https://www.mongodb.com/cloud/atlas)
2. Create a cluster
3. Get connection string
4. Update `.env` file with your connection string

## 📡 API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/tasks` | Get all tasks |
| GET | `/api/tasks/:id` | Get single task |
| POST | `/api/tasks` | Create new task |
| PUT | `/api/tasks/:id` | Update task |
| DELETE | `/api/tasks/:id` | Delete task |
| DELETE | `/api/tasks/completed/all` | Delete all completed tasks |
| PUT | `/api/tasks/reorder/bulk` | Reorder tasks |

## 🎯 Usage

1. **Add Task**: Enter task title, select priority, optionally set reminder, click "Add Task"
2. **Complete Task**: Click "✓ Complete" button
3. **Edit Task**: Click "✏️ Edit" button, modify text, press Enter or click outside
4. **Pin Task**: Click "📌 Pin" to keep task at top
5. **Delete Task**: Click "🗑️ Delete" button
6. **Reorder Tasks**: Drag and drop tasks to reorder
7. **Filter Tasks**: Use dropdown to filter by status or priority
8. **Clear Completed**: Remove all completed tasks at once
9. **Toggle Theme**: Switch between light and dark mode

## 🎨 Features in Detail

### Priority System
- **Low**: Green indicator
- **Medium**: Orange indicator  
- **High**: Red indicator

### Pinned Tasks
- Pinned tasks appear at the top with yellow indicator
- Unpin to return to normal order

### Progress Tracking
- Visual progress bar shows completion percentage
- Counter displays completed vs total tasks

### Responsive Design
- Mobile-friendly interface
- Adapts to all screen sizes
- Touch-friendly on mobile devices

## 🔧 Configuration

### Backend (.env)
```env
PORT=5000
MONGODB_URI=your_mongodb_connection_string
NODE_ENV=development
```

### Frontend (package.json)
```json
"proxy": "http://localhost:5000"
```

## 🐛 Troubleshooting

### Backend won't start
- Check if MongoDB is running
- Verify .env file exists and has correct values
- Check if port 5000 is available

### Frontend can't connect to backend
- Ensure backend is running on port 5000
- Check proxy setting in frontend/package.json
- Verify CORS is enabled in backend

### Database connection errors
- Verify MongoDB is running
- Check connection string format
- For Atlas: Check IP whitelist and credentials

## 📦 Deployment

### Backend (Heroku, Railway, Render)
1. Set environment variables
2. Deploy backend code
3. Note the deployed URL

### Frontend (Vercel, Netlify)
1. Update API_URL in frontend to backend URL
2. Build: `npm run build`
3. Deploy build folder

## 👨‍💻 Development

```bash
# Backend with auto-reload
cd backend
npm run dev

# Frontend with hot reload
cd frontend
npm start
```

## 📄 License

MIT License - feel free to use this project for learning or personal use.

## 🤝 Contributing

Contributions, issues, and feature requests are welcome!

## 📞 Support

If you have any questions or need help, please open an issue.

---

**Built with ❤️ using MERN Stack**