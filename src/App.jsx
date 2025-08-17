import React, { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Hero from './components/hero.jsx';
import Main from './components/main.jsx';
import Navbar from './components/Navbar.jsx';
import Task from './components/task.jsx';
import TodoList from './components/Todo.jsx';

function App() {
  const [currentView, setCurrentView] = useState('hero');

  const handleGetStarted = () => {
    setCurrentView('next');
  };

  return (
    <BrowserRouter>
      {currentView === 'hero' && <Hero onGetStarted={handleGetStarted} />}
      {currentView === 'next' && (
        <div>
          <Navbar />
          <Routes>
            <Route path="/" element={<Main />} />
            <Route path="/main" element={<Main />} />
            <Route path="/task" element={<Task />} />
            <Route path="/task/todo-list" element={<TodoList />} />
          </Routes>
        </div>
      )}
    </BrowserRouter>
  );
}

export default App;