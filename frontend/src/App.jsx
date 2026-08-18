import { useEffect, useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [status, setStatus] = useState("pending");
  const [editingId, setEditingId] = useState(null);

  const API_URL = "http://15.252.96.86:5000/api/tasks";

  const getTasks = async () => {
    try {
      const response = await axios.get(API_URL);
      setTasks(response.data);
    } catch (error) {
      console.error("Error fetching tasks:", error);
    }
  };

  useEffect(() => {
    getTasks();
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      const taskData = {
        title,
        description,
        status,
      };

      if (editingId) {
        await axios.put(`${API_URL}/${editingId}`, taskData);
        setEditingId(null);
      } else {
        await axios.post(API_URL, taskData);
      }

      setTitle("");
      setDescription("");
      setStatus("pending");

      getTasks();
    } catch (error) {
      console.error("Error saving task:", error);
    }
  };

  const editTask = (task) => {
    setTitle(task.title);
    setDescription(task.description || "");
    setStatus(task.status);
    setEditingId(task._id);
  };

  const deleteTask = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      getTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
    }
  };

  const cancelEdit = () => {
    setTitle("");
    setDescription("");
    setStatus("pending");
    setEditingId(null);
  };

  return (
    <div>
      <h1>CloudTask</h1>
      <h2>Task Management Application</h2>

      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Task Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          required
        />

        <br />
        <br />

        <textarea
          placeholder="Task Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
        />

        <br />
        <br />

        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="pending">Pending</option>
          <option value="in-progress">In Progress</option>
          <option value="completed">Completed</option>
        </select>

        <br />
        <br />

        <button type="submit">
          {editingId ? "Update Task" : "Add Task"}
        </button>

        {editingId && (
          <button type="button" onClick={cancelEdit}>
            Cancel
          </button>
        )}
      </form>

      <hr />

      <h2>My Tasks</h2>

      {tasks.length === 0 ? (
        <p>No tasks available.</p>
      ) : (
        tasks.map((task) => (
          <div key={task._id}>
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p>Status: {task.status}</p>

            <button onClick={() => editTask(task)}>
              Edit
            </button>

            <button onClick={() => deleteTask(task._id)}>
              Delete
            </button>

            <hr />
          </div>
        ))
      )}
    </div>
  );
}

export default App;
