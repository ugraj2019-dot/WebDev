import { useState, useEffect } from "react";
import PageTitle from "./components/PageTitle/PageTitle.jsx";
import TaskContainer from "./components/TaskContainer/TaskContainer.jsx";
import Form from "./components/Form/Form.jsx";
import PageHeader from "./components/PageHeader/PageHeader.jsx";
import { getTask } from "./services/TaskService.js";

function App() {
  const [tasks, setTasks] = useState([]);
  const [currentPage, setCurrentPage] = useState(0);
  const containerTitle = "Tasks Due Today";

  useEffect(() => {
    const loadTasks = async () => {
      const savedTasks = await getTask();
      setTasks(savedTasks);
    };
    
    if (currentPage === 0) {
      loadTasks();
    }
  }, [currentPage]);

  return (
    <>
      <PageTitle />
      <PageHeader currentPage={currentPage} setCurrentPage={setCurrentPage} />
      {currentPage === 1 && <Form setCurrentPage={setCurrentPage} />}
      {currentPage === 0 && (
        <TaskContainer containerTitle={containerTitle} tasks={tasks} />
      )}
    </>
  );
}

export default App;