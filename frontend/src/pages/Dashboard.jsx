import React from "react";
import { useEffect, useState } from "react";
import API from "../services/api";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const load = async () => {
    const { data } = await API.get("/tasks");
    setTasks(data);
  };

  useEffect(() => { load(); }, []);

  const add = async () => {
    await API.post("/tasks", { title, completed: false });
    setTitle("");
    load();
  };

  return (
    <div>
      <h2>Task Dashboard</h2>
      <input value={title} onChange={(e)=>setTitle(e.target.value)} />
      <button onClick={add}>Add Task</button>
      {tasks.map(t => <div key={t._id}>{t.title}</div>)}
    </div>
  );
}
