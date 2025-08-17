import React from 'react';
import { Link } from 'react-router-dom';

export default function Task() {
  return (
    <div className="p-4 max-w-md mx-auto bg">
      <h1 className="text-2xl font-bold mb-4">Task Section</h1>
      <ul className="space-y-2">
        <li>
          <Link to="/task/contest" className="text-blue-500 hover:underline">
            Contest
          </Link>
        </li>
        <li>
          <Link to="/task/gym" className="text-blue-500 hover:underline">
            Gym
          </Link>
        </li>
        <li>
          <Link to="/task/todo-list" className="text-blue-500 hover:underline">
            To-Do List
          </Link>
        </li>
      </ul>
    </div>
  );
}
