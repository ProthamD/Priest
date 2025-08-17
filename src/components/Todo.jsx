import React, { useState, useEffect } from 'react';
import { LineChart, Line, XAxis, YAxis, ResponsiveContainer, Area, AreaChart } from 'recharts';

export default function TodoList() {
  const [tasks, setTasks] = useState([]);
  const [newTask, setNewTask] = useState('');
  const [newTaskTarget, setNewTaskTarget] = useState(1);
  const [progressHistory, setProgressHistory] = useState([]);
  const [taskStartTimes, setTaskStartTimes] = useState({});
  const [completionTimes, setCompletionTimes] = useState([]);
  const [streakCount, setStreakCount] = useState(0);
  const [currentDay, setCurrentDay] = useState(new Date());


  // Initialize with some sample data for demonstration
  useEffect(() => {
    const initialData = [];
    const today = new Date();
    for (let i = 6; i >= 0; i--) {
      const date = new Date(today);
      date.setDate(date.getDate() - i);

      const dayLabel = date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
      initialData.push({
        date: dayLabel,
        progress: 0
  // Sample increasing progress
      });
    }
    setProgressHistory(initialData);
  }, []);

  // Update progress history when tasks change
  useEffect(() => {
    const completedTasks = tasks.filter(task => task.completed).length;
    const dayLabel = currentDay.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });

    setProgressHistory(prev => {
      const newHistory = [...prev];
      const dayIndex = newHistory.findIndex(item => item.date === dayLabel);

      if (dayIndex >= 0) {
        newHistory[dayIndex] = { ...newHistory[dayIndex], progress: completedTasks };
      } else {
        // Keep only last 7 days
        if (newHistory.length >= 7) {
          newHistory.shift();
        }
        newHistory.push({ date: dayLabel, progress: completedTasks });
      }
      
      return newHistory;
    });
    
    // Calculate streak
    const completedToday = tasks.filter(task => task.completed).length;
    if (completedToday > 0) {
      setStreakCount(prev => prev + 1);
    }
  }, [tasks, currentDay]);

  // Get motivational message
  const getMotivationalMessage = () => {
    const completedCount = tasks.filter(task => task.completed).length;
    const totalTasks = tasks.length;
    
    if (totalTasks === 0) return "Ready to conquer your goals!";
    if (completedCount === 0) return "Every journey starts with a single step!";
    if (completedCount === totalTasks) return "🎉 Amazing! All tasks completed!";
    if (completedCount / totalTasks >= 0.8) return "🔥 You're on fire! Almost there!";
    if (completedCount / totalTasks >= 0.5) return "💪 Great progress! Keep going!";
    return "🌟 You've got this! Keep pushing!";
  };

  // Calculate daily stats
  const calculateDailyStats = () => {
    const completedToday = tasks.filter(task => task.completed).length;
    const totalToday = tasks.length;
    const avgProgress = progressHistory.length > 0 
      ? Math.round(progressHistory.reduce((sum, day) => sum + day.progress, 0) / progressHistory.length)
      : 0;
    const bestDay = progressHistory.length > 0 
      ? Math.max(...progressHistory.map(day => day.progress))
      : 0;
    
    return { completedToday, totalToday, avgProgress, bestDay };
  };

  // Estimate time for remaining tasks
  const estimateRemainingTime = () => {
    const incompleteTasks = tasks.filter(task => !task.completed);
    const totalRemainingItems = incompleteTasks.reduce((sum, task) => sum + (task.target - task.count), 0);
    const avgTimePerItem = 5; // 5 minutes per item estimate
    return totalRemainingItems * avgTimePerItem;
  };

  const addTask = () => {
    if (newTask.trim()) {
      setTasks([...tasks, { 
        text: newTask, 
        count: 0, 
        target: newTaskTarget, 
        completed: false 
      }]);
      setNewTask('');
      setNewTaskTarget(1);
    }
  };

  const incrementCount = (index) => {
    setTasks(tasks.map((task, i) => {
      if (i === index && task.count < task.target) {
        const newCount = task.count + 1;
        const completed = newCount >= task.target;
        
        // Track completion time
        if (completed && !task.completed) {
          setCompletionTimes(prev => [...prev, {
            task: task.text,
            time: new Date().toLocaleTimeString(),
            date: new Date().toLocaleDateString()
          }]);
        }
        
        return { ...task, count: newCount, completed };
      }
      return task;
    }));
  };

  const decrementCount = (index) => {
    setTasks(tasks.map((task, i) => {
      if (i === index && task.count > 0) {
        const newCount = task.count - 1;
        return { ...task, count: newCount, completed: false };
      }
      return task;
    }));
  };

  const completeTask = (index) => {
    setTasks(tasks.map((task, i) => 
      i === index ? { ...task, completed: !task.completed } : task
    ));
  };

  const removeTask = (index) => {
    setTasks(tasks.filter((_, i) => i !== index));
  };

  // Move to next day logic
  const goToNextDay = () => {
    setCurrentDay(prev => {
      const next = new Date(prev);
      next.setDate(next.getDate() + 1);
      return next;
    });

    setTasks([]);



  };

  return (
    <div
      className="min-h-screen grid grid-cols-1 lg:grid-cols-2 p-3 sm:p-4 lg:p-6 gap-3 sm:gap-4 lg:gap-6"
      style={{
        backgroundImage: "url('/task.jpeg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat"
      }}
    >
      {/* Left: To-Do List - Responsive */}
      <div className="flex items-center justify-center order-1 lg:order-none mt-5">
        <div className="w-full max-w-md lg:max-w-full h-[60vh] sm:h-[70vh] lg:h-[80vh] rounded-lg shadow-xl p-4 sm:p-6 overflow-y-auto bg-black/20 backdrop-blur-lg hide-scrollbar">
          <h1 className="text-xl sm:text-2xl font-bold mb-4 sm:mb-6 text-center bg-gradient-to-t from-fuchsia-500 to-sky-500 bg-clip-text text-transparent">To-Do List</h1>
          
          {/* Next Day Button */}
          <button
            onClick={goToNextDay}
            className="mb-4 px-4 py-2 bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors w-full"
          >
            Next Day
          </button>

          {/* Input section - Mobile optimized */}
          <div className="flex flex-col gap-3 mb-4 sm:mb-6">
            <input
              type="text"
              value={newTask}
              onChange={(e) => setNewTask(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTask()}
              className="border bg-black/20 backdrop-blur-md border-gray-300 p-2 sm:p-3 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 text-sm sm:text-base text-white"
              placeholder="Add a new task (e.g., Solve math problems)"
            />
            
            {/* Target counter input */}
            <div className="flex gap-2 items-center">
              <label className="text-md  text-white font-bold whitespace-nowrap">Target:</label>
              <input
                type="number"
                value={newTaskTarget}
                onChange={(e) => setNewTaskTarget(Math.max(1, parseInt(e.target.value) || 1))}
                className="border border-gray-300 p-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 text-sm w-20"
                min="1"
              />
              <button
                onClick={addTask}
                className="bg-blue-500 text-white px-4 py-2 rounded-lg hover:bg-blue-600 transition-colors text-sm whitespace-nowrap flex-1"
              >
                Add Task
              </button>
            </div>
          </div>
          
          {/* Task list - Mobile optimized */}
          <ul className="space-y-3">
            {tasks.map((task, index) => (
              <li
                key={index}
                className={`bg-gradient-to-tl from-indigo-600 to-slate-700 border border-gray-200 p-3 rounded-lg hover:shadow-sm transition-all ${
                  task.completed ? 'bg-black border-green-200' : ''
                }`}
              >
                {/* Task text and completion status */}
                <div className="flex justify-between items-start mb-2">
                  <span className={`text-sm sm:text-base break-words flex-1 font-bold ${
                    task.completed ? 'text-green-700 line-through' : 'text-white'
                  }`}>
                    {task.text}
                  </span>
                  <button
                    onClick={() => removeTask(index)}
                    className="text-red-500 hover:text-red-700 font-bold transition-colors text-xs sm:text-sm ml-2 text-md"
                  >
                    Remove
                  </button>
                </div>
                
                {/* Progress bar */}
                <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
                  <div 
                    className={`h-2 rounded-full transition-all duration-300 ${
                      task.completed ? 'bg-green-500' : 'bg-blue-500'
                    }`}
                    style={{ width: `${Math.min((task.count / task.target) * 100, 100)}%` }}
                  ></div>
                </div>
                
                {/* Counter controls */}
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => decrementCount(index)}
                      disabled={task.count === 0}
                      className="bg-red-500 text-white w-8 h-8 rounded-full hover:bg-red-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-bold"
                    >
                      -
                    </button>
                    
                    <span className={`font-bold text-sm sm:text-base px-3 py-1 rounded-full ${
                      task.completed 
                        ? 'bg-green-100 text-green-800' 
                        : 'bg-blue-100 text-blue-800'
                    }`}>
                      {task.count}/{task.target}
                    </span>
                    
                    <button
                      onClick={() => incrementCount(index)}
                      disabled={task.count >= task.target}
                      className="bg-green-500 text-white w-8 h-8 rounded-full hover:bg-green-600 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors text-sm font-bold"
                    >
                      +
                    </button>
                  </div>
                  
                  {/* Completion status */}
                  {task.completed && (
                    <div className="flex items-center gap-1">
                      <svg className="w-5 h-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-green-600 font-medium text-xs sm:text-sm">Complete!</span>
                    </div>
                  )}
                </div>
              </li>
            ))}
          </ul>
          
          {tasks.length === 0 && (
            <div className="text-center text-white mt-6 sm:mt-8 text-sm sm:text-base">
              No tasks yet. Add one above!
            </div>
          )}
        </div>
      </div>

      {/* Right: Two stacked sections - Mobile responsive with fixed height */}
      <div className="flex flex-col h-[60vh] sm:h-[70vh] lg:h-screen gap-3 sm:gap-4 lg:gap-6 justify-center p-2 sm:p-4 lg:p-6 order-2 lg:order-none">
        {/* Top section - Progress Graph */}
        <div className="w-full flex-1 rounded-lg shadow-lg backdrop-blur-sm min-h-[25vh] sm:min-h-[30vh] lg:min-h-[35vh] overflow-hidden" 
             style={{ backgroundColor: '#1e293b' }}>
          <div className="h-full p-3 sm:p-4 flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-start mb-2">
              <div>
                <h3 className="text-white text-lg font-medium">Task completion progress</h3>
                <p className="text-gray-400 text-sm">Last 7 days</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1">
                  <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                  <span className="text-gray-300 text-xs">Completed</span>
                </div>
              </div>
            </div>
            
            {/* Chart - Enhanced with area fill */}
            <div className="flex-1 min-h-0">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={progressHistory}
                  margin={{ top: 5, right: 5, left: 5, bottom: 5 }}
                >
                  <defs>
                    <linearGradient id="progressGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.05}/>
                    </linearGradient>
                  </defs>
                  <XAxis 
                    dataKey="date" 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#9ca3af' }}
                    interval={0}
                  />
                  <YAxis 
                    axisLine={false}
                    tickLine={false}
                    tick={{ fontSize: 11, fill: '#9ca3af' }}
                    domain={[0, 'dataMax + 1']}
                  />
                  <Area
                    type="monotone"
                    dataKey="progress"
                    stroke="#3b82f6"
                    strokeWidth={3}
                    fill="url(#progressGradient)"
                    dot={{ fill: '#3b82f6', strokeWidth: 2, r: 4, stroke: '#ffffff' }}
                    activeDot={{ r: 6, stroke: '#3b82f6', strokeWidth: 2, fill: '#ffffff' }}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
            
            {/* Current stats */}
            <div className="flex justify-between text-sm mt-2">
              <span className="text-gray-400">
                {tasks.filter(task => task.completed).length} completed today
              </span>
              <span className="text-blue-400 font-medium">
                {tasks.length > 0 
                  ? `${Math.round((tasks.filter(task => task.completed).length / tasks.length) * 100)}% rate`
                  : '0% rate'
                }
              </span>
            </div>
          </div>
        </div>
        
        {/* Bottom section - Stats, Motivation & Time Tracking */}
        <div className="w-full flex-1 rounded-lg shadow-lg backdrop-blur-sm min-h-[25vh] sm:min-h-[30vh] lg:min-h-[35vh] overflow-hidden" 
             style={{ backgroundColor: '#1e293b' }}>
          <div className="h-full p-3 sm:p-4 flex flex-col">
            {/* Header */}
            <div className="flex justify-between items-center mb-3">
              <h3 className="text-white text-lg font-medium">Daily Insights</h3>
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-gray-300 text-xs font-medium">Live Stats</span>
              </div>
            </div>
            
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-3 mb-3 flex-1">
              {(() => {
                const stats = calculateDailyStats();
                return (
                  <>
                    <div className="bg-black/20 rounded-lg p-2 backdrop-blur-sm">
                      <div className="text-blue-400 text-xs font-medium">Today's Progress</div>
                      <div className="text-white text-lg font-bold">{stats.completedToday}/{stats.totalToday}</div>
                    </div>
                    <div className="bg-black/20 rounded-lg p-2 backdrop-blur-sm">
                      <div className="text-green-400 text-xs font-medium">Daily Average</div>
                      <div className="text-white text-lg font-bold">{stats.avgProgress}</div>
                    </div>
                    <div className="bg-black/20 rounded-lg p-2 backdrop-blur-sm">
                      <div className="text-purple-400 text-xs font-medium">Best Day</div>
                      <div className="text-white text-lg font-bold">{stats.bestDay}</div>
                    </div>
                    <div className="bg-black/20 rounded-lg p-2 backdrop-blur-sm">
                      <div className="text-orange-400 text-xs font-medium">Est. Time Left</div>
                      <div className="text-white text-lg font-bold">{estimateRemainingTime()}m</div>
                    </div>
                  </>
                );
              })()}
            </div>
            
            {/* Motivational Section */}
            <div className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 rounded-lg p-3 backdrop-blur-sm">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-yellow-400">🌟</span>
                <span className="text-gray-300 text-xs font-medium">MOTIVATION</span>
              </div>
              <div className="text-white text-sm font-medium">
                {getMotivationalMessage()}
              </div>
              {streakCount > 0 && (
                <div className="text-yellow-400 text-xs mt-1">
                  🔥 {streakCount} day streak!
                </div>
              )}
            </div>
            
            {/* Recent Completions */}
            {completionTimes.length > 0 && (
              <div className="mt-2 bg-black/20 rounded-lg p-2 backdrop-blur-sm">
                <div className="text-green-400 text-xs font-medium mb-1">Latest Achievement</div>
                <div className="text-white text-xs">
                  "{completionTimes[completionTimes.length - 1]?.task}" at {completionTimes[completionTimes.length - 1]?.time}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}