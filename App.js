
import React, { useState } from 'react';
import { StatusBar } from 'expo-status-bar';

import TaskListScreen from './src/screens/TaskListScreen';
import TaskFormScreen from './src/screens/TaskFormScreen';
import TaskDetailScreen from './src/screens/TaskDetailScreen';

export default function App() {
  const [tasks, setTasks] = useState([]);
  const [selectedTask, setSelectedTask] = useState(null);
  const [currentView, setCurrentView] = useState('list');

  const handleAddTask = (newTask) => {
    setTasks((previousTasks) => [...previousTasks, newTask]);
    setCurrentView('list');
  };

  const handleSelectTask = (task) => {
    setSelectedTask(task);
    setCurrentView('detail');
  };

  const handleBack = () => {
    setSelectedTask(null);
    setCurrentView('list');
  };

  return (
    <>
      <StatusBar style="dark" />

      {currentView === 'list' && (
        <TaskListScreen
          tasks={tasks}
          onSelectTask={handleSelectTask}
          onNewTask={() => setCurrentView('form')}
        />
      )}

      {currentView === 'form' && (
        <TaskFormScreen
          onSave={handleAddTask}
          onCancel={() => setCurrentView('list')}
        />
      )}

      {currentView === 'detail' && selectedTask && (
        <TaskDetailScreen
          task={selectedTask}
          onBack={handleBack}
        />
      )}
    </>
  );
}
