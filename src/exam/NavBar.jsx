import React from 'react';
import { Link, Routes, Route } from 'react-router-dom';
import Home from './Home';
import Registration from './AddCourse';
import CourseList from './DisplayCourse';
import ApiDemo from "./ApiDemo";
import './style.css';
const NavBar = () => {
    return (
        
          
<div>
    <nav className="navbar">
      <div className="navbar-container">
        <div className="navbar-logo">
          <Link to="/" className="logo-link">
            
          </Link>
        </div>
        <ul className="nav-menu">
          <li className="nav-item">
            <Link to="/" className="nav-link">
              Home
            </Link>
          </li>
          
          <li className="nav-item">
            <Link to="/Registration" className="nav-link">
              Registration
            </Link>
          </li>
          <li className="nav-item">
            <Link to="/CourseList" className="nav-link">
              Courses List
            </Link>
          </li>
           <li className="nav-item">
            <Link to="/ApiDemo" className="nav-link">
              ApiDemo
            </Link>
          </li> 
            </ul>
      </div>
    </nav>

<Routes>
        <Route path="/" element={<Home />} />
        <Route path="/Registration" element={<Registration />} />
        <Route path="/CourseList" element={<CourseList />} />
        <Route path="/ApiDemo" element={<ApiDemo />} />
      </Routes>


    </div>

    
        
    );
}

export default NavBar;
