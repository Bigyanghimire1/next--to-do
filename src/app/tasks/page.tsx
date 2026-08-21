
"use client";
import TaskList from "@/src/component/TaskList";
import { useEffect, useState } from "react";


type props = {};
export interface Task {
   id: string;
  title: string;
 iscompleted: boolean;
}

export default function taskpage({}: props) {

  const[tasks,setTasks] = useState <Task[]>([]);
   const [ isLoaded, setIsLoaded] =useState(false);

  useEffect(() => {
    const storedTasks = localStorage.getItem("tasks");
    if (storedTasks) {
      setTasks(JSON.parse(storedTasks));
    }
    setIsLoaded(true); // NEW: mark loading as done, whether or not there was data
  }, []);
  useEffect(() => {
    if (!isLoaded) return; // NEW: don't save until we've loaded first! avoids overwriting with []
    localStorage.setItem("tasks", JSON.stringify(tasks));
  }, [tasks, isLoaded]);
  return (
  <div>
      <TaskList
        tasklist={tasks}
        setTasks={setTasks}
      />
    </div>
  );
}

