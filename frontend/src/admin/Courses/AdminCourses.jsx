import React, { useState } from "react";
import Layout from "../Utils/Layout";
import { useNavigate } from "react-router-dom";
import { CourseData } from "../../context/CourseContext";
import CourseCard from "../../components/coursecard/CourseCard";
import "./admincourses.css";
import toast from "react-hot-toast";
import axios from "axios";
import { server } from "../../main";
import { FaBookOpen, FaCloudUploadAlt, FaPlus } from "react-icons/fa";

const categories = [
  "HTML",
  "CSS",
  "MATH",
  "Node.js",
  "Artificial Intelligence",
];

const hasAdminAccess = (user) => {
  const role = user?.role?.toLowerCase();
  const mainrole = user?.mainrole?.toLowerCase();

  return role === "admin" || mainrole === "admin" || mainrole === "superadmin";
};

const AdminCourses = ({ user }) => {
  const navigate = useNavigate();

  if (user && !hasAdminAccess(user)) return navigate("/");

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [createdBy, setCreatedBy] = useState("");
  const [duration, setDuration] = useState("");
  const [image, setImage] = useState("");
  const [imagePrev, setImagePrev] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);

  const changeImageHandler = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {
      setImagePrev(reader.result);
      setImage(file);
    };
  };

  const { courses, fetchCourses } = CourseData();

  const submitHandler = async (e) => {
    e.preventDefault();
    setBtnLoading(true);

    const myForm = new FormData();

    myForm.append("title", title);
    myForm.append("description", description);
    myForm.append("category", category);
    myForm.append("price", price);
    myForm.append("createdBy", createdBy);
    myForm.append("duration", duration);
    myForm.append("file", image);

    try {
      const { data } = await axios.post(`${server}/api/course/new`, myForm, {
        headers: {
          token: localStorage.getItem("token"),
        },
        timeout: 20000,
      });

      toast.success(data.message);
      await fetchCourses();
      setImage("");
      setTitle("");
      setDescription("");
      setDuration("");
      setImagePrev("");
      setCreatedBy("");
      setPrice("");
      setCategory("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Course add nahi ho saka");
    } finally {
      setBtnLoading(false);
    }
  };

  return (
    <Layout>
      <div className="admin-courses">
        <div className="left">
          <div className="courses-heading">
            <div><span>COURSE LIBRARY</span><h1>All Courses</h1><p>Create and manage your learning content.</p></div>
            <strong>{courses?.length || 0} courses</strong>
          </div>
          <div className="dashboard-content">
            {courses && courses.length > 0 ? (
              courses.map((e) => {
                return <CourseCard key={e._id} course={e} />;
              })
            ) : (
              <div className="empty-courses"><FaBookOpen /><h3>No courses yet</h3><p>Create your first course using the form.</p></div>
            )}
          </div>
        </div>

        <div className="right">
          <div className="add-course">
            <div className="course-form">
              <div className="form-heading"><span><FaPlus /></span><div><h2>Add Course</h2><p>Publish a new learning experience</p></div></div>
              <form onSubmit={submitHandler}>
                <label htmlFor="course-title">Course title</label>
                <input
                  id="course-title"
                  type="text"
                  placeholder="e.g. React for Beginners"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  required
                />

                <label htmlFor="course-description">Description</label>
                <textarea
                  id="course-description"
                  placeholder="What will students learn?"
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  required
                />

                <div className="form-row"><div>
                <label htmlFor="course-price">Price (₹)</label>
                <input
                  id="course-price"
                  type="number"
                  min="0"
                  placeholder="999"
                  value={price}
                  onChange={(e) => setPrice(e.target.value)}
                  required
                />

                </div><div>
                <label htmlFor="course-duration">Duration (weeks)</label>
                <input
                  id="course-duration"
                  type="number"
                  min="1"
                  placeholder="8"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  required
                />
                </div></div>

                <label htmlFor="course-author">Instructor</label>
                <input id="course-author" type="text" placeholder="Instructor name" value={createdBy} onChange={(e) => setCreatedBy(e.target.value)} required />

                <label htmlFor="course-category">Category</label>
                <select
                  id="course-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  required
                >
                  <option value={""}>Select Category</option>
                  {categories.map((e) => (
                    <option value={e} key={e}>
                      {e}
                    </option>
                  ))}
                </select>

                <label className="upload-box" htmlFor="course-image">
                  {imagePrev ? <img src={imagePrev} alt="Course preview" /> : <><FaCloudUploadAlt /><strong>Upload cover image</strong><small>PNG or JPG recommended</small></>}
                </label>
                <input id="course-image" className="file-input" type="file" accept="image/*" required onChange={changeImageHandler} />

                <button
                  type="submit"
                  disabled={btnLoading}
                  className="common-btn"
                >
                  <FaPlus /> {btnLoading ? "Creating..." : "Create Course"}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </Layout>
  );
};

export default AdminCourses;
