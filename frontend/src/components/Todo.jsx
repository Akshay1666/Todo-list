import { useTodos } from "../hooks/useTodos";

function Todo() {
  const {
    tasks,
    title,
    setTitle,
    addTask,
    removeTask,
    toggleTask
  } = useTodos();

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center">
      <div className="bg-white p-6 rounded-lg shadow-lg w-[500px]">
        <h1 className="text-3xl font-bold text-center mb-4">
          To-Do App
        </h1>

        <div className="flex gap-2 mb-4">
          <input
            className="border p-2 w-full rounded"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter task"
          />
          <button
            onClick={addTask}
            className="bg-blue-500 text-white px-4 rounded"
          >
            Add
          </button>
        </div>

        {tasks.map((task) => (
          <div
            key={task._id}
            className="flex justify-between bg-gray-50 p-3 mb-2 rounded"
          >
            <span
              onClick={() => toggleTask(task)}
              className={`cursor-pointer ${
                task.completed ? "line-through text-gray-400" : ""
              }`}
            >
              {task.title}
            </span>

            <button
              onClick={() => removeTask(task._id)}
              className="bg-red-500 text-white px-3 py-1 rounded"
            >
              Delete
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Todo;
