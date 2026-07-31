import { useState } from "react";
import TaskItem from "../TaskItem/TaskItem.jsx";
import "./TaskContainer.css";

function TaskContainer({ containerTitle, tasks }) {
  const [filterUrgent, setFilterUrgent] = useState(false);

  const toggleUrgentFilter = () => {
    setFilterUrgent((prev) => !prev);
  };

  let filteredTasks = tasks;
  if (filterUrgent) {
    filteredTasks = tasks.filter((x) => x.isUrgent);
  }

  if (tasks.length === 0) {
    return <h2>No Pending Tasks</h2>;
  }

  return (
    <>
      <h2>{containerTitle}</h2>
      <div>
        <input
          type="checkbox"
          checked={filterUrgent}
          id="urgent-filter"
          onChange={toggleUrgentFilter}
        />
        <label htmlFor="urgent-filter">Filter Urgent</label>
      </div>
      <ul>
        {filteredTasks.map((task, index) => (
          <TaskItem key={index} task={task} />
        ))}
      </ul>
    </>
  );
}

export default TaskContainer;
