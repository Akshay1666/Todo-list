import { useEffect, useState } from "react";
import {
  createTask,
  deleteTask,
  getTasks,
  updateTask
} from "../api/todoApi";

export const useTodos = () => {
  const [tasks, setTasks] = useState([]);
  const [title, setTitle] = useState("");

  const fetchTasks = async () => {
    const res = await getTasks();
    setTasks(res.data);
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  const addTask = async () => {
    if (!title) return;
    await createTask(title);
    setTitle("");
    fetchTasks();
  };

  const removeTask = async (id) => {
    await deleteTask(id);
    fetchTasks();
  };

  const toggleTask = async (task) => {
    await updateTask(task._id, {
      completed: !task.completed
    });
    fetchTasks();
  };

  return {
    tasks,
    title,
    setTitle,
    addTask,
    removeTask,
    toggleTask
  };
};
