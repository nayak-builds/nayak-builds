import type { Task } from "../types";

type TaskCardProps = {
  task: Task;
};

function Taskcard({ task }: TaskCardProps) {
  return (

    <div className="border rounded-xl p-4 shadow-sm bg-white space-y-3">
      
    {/* Header */}
    <div className="flex items-start justify-between">
      <h2 className="text-lg font-semibold text-gray-800">
        {task.title}
      </h2>

      <button className="text-red-500 hover:text-red-700 text-sm font-medium">
        Delete
      </button>
    </div>

    {/* Description */}
    <p className="text-sm text-gray-600">
      {task.description}
    </p>

    {/* Footer */}
    <div className="flex items-center gap-2 pt-2">
      
      {/* Priority Badge */}
      <span
        className={`
          px-3 py-1 rounded-full text-xs font-medium
          ${
            task.priority === "high"
              ? "bg-red-100 text-red-700"
              : task.priority === "medium"
              ? "bg-yellow-100 text-yellow-700"
              : "bg-green-100 text-green-700"
          }
        `}
      >
        {task.priority}
      </span>

      {/* Status Badge */}
      <span className="px-3 py-1 rounded-full text-xs font-medium bg-gray-100 text-gray-700">
        {task.status}
      </span>
    </div>
  </div>
  );
};

export default Taskcard;
