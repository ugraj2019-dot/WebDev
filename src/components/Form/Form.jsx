import { useState } from "react";
import { createTask } from "../../services/TaskService.js";
import "./Form.css";

function Form({ setCurrentPage }) {
  const [title, setTitle] = useState("");
  const [deadline, setDeadline] = useState("");
  const [isUrgent, setIsUrgent] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    await createTask(title, deadline, isUrgent);

    setTitle("");
    setDeadline("");
    setIsUrgent(false);

    alert("Task saved successfully");
    setCurrentPage(0);
  };

  return (
    <>
      <h2>Add New Task</h2>
      <form onSubmit={handleSubmit}>
        <div>
          <label>Title</label>
          <br />
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />
        </div>

        <div>
          <label>Deadline</label>
          <br />
          <input
            type="datetime-local"
            value={deadline}
            onChange={(e) => setDeadline(e.target.value)}
            required
          />
        </div>

        <div>
          <input
            type="checkbox"
            checked={isUrgent}
            onChange={(e) => setIsUrgent(e.target.checked)}
          />
          <label>Is the task Urgent?</label>
        </div>

        <button>Submit</button>
      </form>
    </>
  );
}

export default Form;
