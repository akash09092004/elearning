import React, { useEffect, useState } from "react";
import "./users.css";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { server } from "../../main";
import Layout from "../Utils/Layout";
import toast from "react-hot-toast";

const hasAdminAccess = (user) => {
  const role = user?.role?.toLowerCase();
  const mainrole = user?.mainrole?.toLowerCase();

  return role === "admin" || mainrole === "admin" || mainrole === "superadmin";
};

const AdminUsers = ({ user }) => {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [workingUserId, setWorkingUserId] = useState(null);

  async function fetchUsers() {
    try {
      const { data } = await axios.get(`${server}/api/users`, {
        headers: {
          token: localStorage.getItem("token"),
        },
        timeout: 15000,
      });

      setUsers(data.users);
    } catch (error) {
      toast.error(error.response?.data?.message || "Users load nahi ho sake");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    if (!hasAdminAccess(user)) {
      navigate("/", { replace: true });
      return;
    }
    fetchUsers();
  }, [user, navigate]);

  const updateRole = async (id) => {
    if (confirm("are you sure you want to update this user role")) {
      setWorkingUserId(id);
      try {
        const { data } = await axios.put(
          `${server}/api/user/${id}`,
          {},
          {
            headers: {
              token: localStorage.getItem("token"),
            },
          }
        );

        toast.success(data.message);
        fetchUsers();
      } catch (error) {
        toast.error(error.response?.data?.message || "Role update nahi ho saka");
      } finally {
        setWorkingUserId(null);
      }
    }
  };

  const deleteUserHandler = async (id) => {
    if (confirm("Are you sure you want to delete this user?")) {
      setWorkingUserId(id);
      try {
        const { data } = await axios.delete(
          `${server}/api/user/${id}`,
          {
            headers: {
              token: localStorage.getItem("token"),
            },
          }
        );

        toast.success(data.message);
        fetchUsers();
      } catch (error) {
        toast.error(error.response?.data?.message || "User delete nahi ho saka");
      } finally {
        setWorkingUserId(null);
      }
    }
  };

  return (
    <Layout>
      <div className="users">
        <div className="users-heading">
          <div>
            <h1>All Users</h1>
            <p>Manage user access and accounts</p>
          </div>
          <span className="users-count">{users.length} users</span>
        </div>

        <div className="users-table-wrap">
          {loading ? (
            <div className="users-state">Loading users...</div>
          ) : users.length === 0 ? (
            <div className="users-state">No users found.</div>
          ) : (
            <table className="users-table">
              <thead>
                <tr>
                  <th>#</th><th>Name</th><th>Email</th><th>Role</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((account, index) => (
                  <tr key={account._id}>
                    <td data-label="#">{index + 1}</td>
                    <td data-label="Name" className="user-name">{account.name}</td>
                    <td data-label="Email">{account.email}</td>
                    <td data-label="Role"><span className={`role-badge role-${account.role}`}>{account.role}</span></td>
                    <td data-label="Actions">
                      <div className="user-actions">
                        <button disabled={workingUserId === account._id} onClick={() => updateRole(account._id)} className="action-btn role-btn">
                          {account.role === "admin" ? "Make User" : "Make Admin"}
                        </button>
                        <button disabled={workingUserId === account._id} onClick={() => deleteUserHandler(account._id)} className="action-btn delete-btn">Delete</button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      </div>
    </Layout>
  );
};

export default AdminUsers;
