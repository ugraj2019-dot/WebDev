import "./TaskItem.css";

function TaskItem({ task }) {
  return (
    <li className={task.isUrgent ? "task-item urgent-task" : "task-item"}>
      <span>{task.deadline}</span>-<span>{task.title}</span>
    </li>
  );
}

export default TaskItem;
