import React from "react";
import { MdDashboard } from "react-icons/md";
import "./account.css";
import { IoMdLogOut } from "react-icons/io";
import { UserData } from "../../context/UserContext";
import toast from "react-hot-toast";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { server } from "../../main";

const hasAdminAccess = (user) => {
  const role = user?.role?.toLowerCase();
  const mainrole = user?.mainrole?.toLowerCase();

  return role === "admin" || mainrole === "admin" || mainrole === "superadmin";
};

const Account = ({ user }) => {
  const { setIsAuth, setUser } = UserData();

  const navigate = useNavigate();

  const logoutHandler = () => {
    localStorage.clear();
    setUser([]);
    setIsAuth(false);
    toast.success("Logged Out");
    navigate("/login");
  };
  
  const handleAdminClick = async () => {
    try {
      // Fetch fresh user data from server
      const { data } = await axios.get(`${server}/api/user/me`, {
        headers: {
          token: localStorage.getItem("token"),
        },
        timeout: 15000,
      });
      
      const freshUser = data.user;
      
      if (hasAdminAccess(freshUser)) {
        setUser(freshUser);
        navigate(`/admin/dashboard`);
      } else {
        toast.error("You are not an admin");
      }
    } catch (error) {
      console.error(error);
      const message = error.response?.data?.message ||
        (error.code === "ECONNABORTED"
          ? "Server is taking too long"
          : "Unable to connect to the server");
      toast.error(message);
    }
  };
  return (
    <div>
      {user && (
        <div className="profile">
          <h2>My Profile</h2>
          <div className="profile-info">
            <p>
              <strong>Name - {user.name}</strong>
            </p>

            <p>
              <strong>Email - {user.email}</strong>
            </p>

            <button
              onClick={() => navigate(`/user/${user._id}/dashboard`)}
              className="common-btn"
            >
              <MdDashboard />
              Dashboard
            </button>

            <br />

            {hasAdminAccess(user) && (
              <button onClick={handleAdminClick} className="common-btn">
                <MdDashboard />
                Admin Dashboard
              </button>
            )}

            <br />

            <button
              onClick={logoutHandler}
              className="common-btn"
              style={{ background: "red" }}
            >
              <IoMdLogOut />
              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default Account;
