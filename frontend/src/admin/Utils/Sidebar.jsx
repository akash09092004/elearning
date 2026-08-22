import React from "react";
import "./common.css";
import { NavLink, useNavigate } from "react-router-dom";
import { AiFillHome, AiOutlineLogout } from "react-icons/ai";
import { FaBook, FaUserAlt } from "react-icons/fa";
import { UserData } from "../../context/UserContext";

const Sidebar = () => {
  const { user, setUser, setIsAuth } = UserData();
  const navigate = useNavigate();
  const logout = () => {
    localStorage.clear();
    setUser([]);
    setIsAuth(false);
    navigate("/login");
  };
  return (
    <div className="sidebar">
      <ul>
        <li>
          <NavLink to="/admin/dashboard">
            <div className="icon">
              <AiFillHome />
            </div>
            <span>Home</span>
          </NavLink>
        </li>

        <li>
          <NavLink to="/admin/course">
            <div className="icon">
              <FaBook />
            </div>
            <span>Courses</span>
          </NavLink>
        </li>

        {user && (user.mainrole === "superadmin" || user.role === "admin") && (
          <li>
            <NavLink to="/admin/users">
              <div className="icon">
                <FaUserAlt />
              </div>
              <span>Users</span>
            </NavLink>
          </li>
        )}

        <li className="logout-item">
          <button type="button" onClick={logout}>
            <div className="icon">
              <AiOutlineLogout />
            </div>
            <span>Logout</span>
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;
