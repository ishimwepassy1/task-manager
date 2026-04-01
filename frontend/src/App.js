import { useState, useEffect } from "react";
import React from "react";
import { initializeApp } from "firebase/app";
import { getAuth, signInWithPopup, GoogleAuthProvider } from "firebase/auth";

const firebaseConfig = {
  apiKey: "YOUR_FIREBASE_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_SENDER_ID",
  appId: "YOUR_APP_ID"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

function App() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState("");
  function loginWithGoogle() {
  signInWithPopup(auth, provider)
    .then((result) => {
      console.log(result.user);
      alert(`Hello ${result.user.displayName}!`);
    })
    .catch((error) => console.error(error));
}
function App() {
  return (
    <div className="App">
      <h1>Task Manager</h1>
      <button onClick={loginWithGoogle}>Login with Google</button>
    </div>
  );
}



  // Fetch tasks
  const fetchTasks = () => {
    fetch('http://myapp.local:3000/tasks', { credentials: 'include' })
      .then(res => res.json())
      .then(data => setTasks(data));
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  // Add task
  const handleAddTask = () => {
    if (!newTask) return;

    fetch("http://localhost:5000/tasks", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({ title: newTask })
    })
      .then(() => {
        setNewTask("");
        fetchTasks();
      });
  };

  // Delete task
  const handleDelete = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "DELETE"
    }).then(() => fetchTasks());
  };

  // Toggle complete
  const handleComplete = (id) => {
    fetch(`http://localhost:5000/tasks/${id}`, {
      method: "PUT"
    }).then(() => fetchTasks());
  };

  return (
    <div style={{ padding: "2rem" }}>
      <h1>Task Manager</h1>

      <input
        type="text"
        value={newTask}
        onChange={(e) => setNewTask(e.target.value)}
        placeholder="Enter task"
      />
      <button onClick={handleAddTask}>Add</button>

      <ul>
        {tasks.map(task => (
          <li key={task.id}>
            <span
              style={{
                textDecoration: task.completed ? "line-through" : "none",
                marginRight: "10px"
              }}
            >
              {task.title}
            </span>

            <button onClick={() => handleComplete(task.id)}>
              ✅
            </button>

            <button onClick={() => handleDelete(task.id)}>
              ❌
            </button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;