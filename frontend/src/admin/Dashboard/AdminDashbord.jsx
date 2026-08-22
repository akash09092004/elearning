import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Layout from "../Utils/Layout";
import axios from "axios";
import { server } from "../../main";
import "./dashboard.css";
import { FaBookOpen, FaChalkboardTeacher, FaUsers } from "react-icons/fa";
import { MdArrowForward } from "react-icons/md";

const AdminDashbord = ({ user }) => {
  const navigate = useNavigate();

  const [stats, setStats] = useState({});
  const [loading, setLoading] = useState(true);

  async function fetchStats() {
    try {
      const { data } = await axios.get(`${server}/api/stats`, {
        headers: {
          token: localStorage.getItem("token"),
        },
        timeout: 15000,
      });

      setStats(data.stats);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchStats();
  }, []);
  return (
    <Layout>
      <main className="admin-overview">
        <div className="overview-heading">
          <div>
            <span className="eyebrow">ADMIN PANEL</span>
            <h1>Welcome back, {user?.name || "Admin"}</h1>
            <p>Here is what is happening on your learning platform.</p>
          </div>
          <span className="admin-badge">Administrator</span>
        </div>

        <section className="stats-grid">
          <button className="stat-card courses-stat" onClick={() => navigate("/admin/course")}>
            <span className="stat-icon"><FaBookOpen /></span>
            <span className="stat-info"><small>Total Courses</small><strong>{loading ? "—" : stats.totalCoures ?? 0}</strong></span>
            <MdArrowForward className="stat-arrow" />
          </button>
          <button className="stat-card lectures-stat" onClick={() => navigate("/admin/course")}>
            <span className="stat-icon"><FaChalkboardTeacher /></span>
            <span className="stat-info"><small>Total Lectures</small><strong>{loading ? "—" : stats.totalLectures ?? 0}</strong></span>
            <MdArrowForward className="stat-arrow" />
          </button>
          <button className="stat-card users-stat" onClick={() => navigate("/admin/users")}>
            <span className="stat-icon"><FaUsers /></span>
            <span className="stat-info"><small>Total Users</small><strong>{loading ? "—" : stats.totalUsers ?? 0}</strong></span>
            <MdArrowForward className="stat-arrow" />
          </button>
        </section>

        <section className="quick-panel">
          <div><h2>Quick actions</h2><p>Manage your platform from one place.</p></div>
          <div className="quick-actions">
            <button onClick={() => navigate("/admin/course")}>Manage courses <MdArrowForward /></button>
            <button onClick={() => navigate("/admin/users")}>Manage users <MdArrowForward /></button>
          </div>
        </section>
      </main>
    </Layout>
  );
};

export default AdminDashbord;
