import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './pages/Home';
import Courses from './pages/Courses';
import Lessons from './pages/Lessons';
import Students from './pages/Students';
import Enrollments from './pages/Enrollments';
import './App.css';

function App() {
  return (
    <Router>
      <div className="App">
        <nav className="navbar">
          <div className="nav-container">
            <Link to="/" className="nav-logo">
              📚 LMS
            </Link>
            <ul className="nav-menu">
              <li className="nav-item">
                <Link to="/" className="nav-link">
                  Home
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/courses" className="nav-link">
                  Courses
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/lessons" className="nav-link">
                  Lessons
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/students" className="nav-link">
                  Students
                </Link>
              </li>
              <li className="nav-item">
                <Link to="/enrollments" className="nav-link">
                  Enrollments
                </Link>
              </li>
            </ul>
          </div>
        </nav>

        <main className="main-content">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/lessons" element={<Lessons />} />
            <Route path="/students" element={<Students />} />
            <Route path="/enrollments" element={<Enrollments />} />
          </Routes>
        </main>

        <footer className="footer">
          <p>&copy; 2024 Learning Management System. All rights reserved.</p>
        </footer>
      </div>
    </Router>
  );
}

export default App;
