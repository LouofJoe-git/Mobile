import React, { createContext, useContext, useState } from "react";
import initialTasks from "../app/response.json";
import { TaskItem } from "../app/task";

interface TaskContextType {
  tasks: TaskItem[];
  addTask: (task: TaskItem) => void;
  finishTask: (id: number) => void;
}

const TaskContext = createContext<TaskContextType>({
  tasks: [],
  addTask: () => {},
  finishTask: () => {},
});

export const TaskProvider = ({ children }: { children: React.ReactNode }) => {
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);

  const addTask = (task: TaskItem) => {
    setTasks((prev) => [task, ...prev]);
  };

  const finishTask = (id: number) => {
    setTasks((prev) => prev.filter((item) => item.id !== id));
  };

  return (
    <TaskContext.Provider value={{ tasks, addTask, finishTask }}>
      {children}
    </TaskContext.Provider>
  );
};

export const useTasks = () => useContext(TaskContext);
