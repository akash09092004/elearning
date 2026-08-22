import React, { useEffect, useState } from "react";
import "./lecture.css";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";
import { server } from "../../main";
import Loading from "../../components/loading/Loading";
import toast from "react-hot-toast";
import { TiTick } from "react-icons/ti";
import { FaBookOpen, FaCloudUploadAlt, FaPlay, FaPlus, FaTrash } from "react-icons/fa";
import { IoClose } from "react-icons/io5";

const Lecture = ({ user }) => {
  const [lectures, setLectures] = useState([]);
  const [lecture, setLecture] = useState({});
  const [loading, setLoading] = useState(true);
  const [lecLoading, setLecLoading] = useState(false);
  const [show, setShow] = useState(false);
  const params = useParams();
  const navigate = useNavigate();
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [video, setvideo] = useState("");
  const [videoPrev, setVideoPrev] = useState("");
  const [btnLoading, setBtnLoading] = useState(false);

  if (user && user.role !== "admin" && !user.subscription.includes(params.id))
    return navigate("/");

  async function fetchLectures() {
    try {
      const { data } = await axios.get(`${server}/api/lectures/${params.id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setLectures(data.lectures);
      if (data.lectures.length > 0) await fetchLecture(data.lectures[0]._id);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  async function fetchLecture(id) {
    setLecLoading(true);
    try {
      const { data } = await axios.get(`${server}/api/lecture/${id}`, {
        headers: {
          token: localStorage.getItem("token"),
        },
      });
      setLecture(data.lecture);
      setLecLoading(false);
    } catch (error) {
      console.log(error);
      setLecLoading(false);
    }
  }

  const changeVideoHandler = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    const reader = new FileReader();

    reader.readAsDataURL(file);

    reader.onloadend = () => {
      setVideoPrev(reader.result);
      setvideo(file);
    };
  };

  const submitHandler = async (e) => {
    setBtnLoading(true);
    e.preventDefault();
    const myForm = new FormData();

    myForm.append("title", title);
    myForm.append("description", description);
    myForm.append("file", video);

    try {
      const { data } = await axios.post(
        `${server}/api/course/${params.id}`,
        myForm,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
          timeout: 30000,
        }
      );

      toast.success(data.message);
      setShow(false);
      await fetchLectures();
      setTitle("");
      setDescription("");
      setvideo("");
      setVideoPrev("");
    } catch (error) {
      toast.error(error.response?.data?.message || "Lecture add nahi ho saka");
    } finally {
      setBtnLoading(false);
    }
  };

  const deleteHandler = async (id) => {
    if (confirm("Are you sure you want to delete this lecture")) {
      try {
        const { data } = await axios.delete(`${server}/api/lecture/${id}`, {
          headers: {
            token: localStorage.getItem("token"),
          },
        });

        toast.success(data.message);
        fetchLectures();
      } catch (error) {
        toast.error(error.response?.data?.message || "Lecture delete nahi ho saka");
      }
    }
  };

  const [completed, setCompleted] = useState("");
  const [completedLec, setCompletedLec] = useState("");
  const [lectLength, setLectLength] = useState("");
  const [progress, setProgress] = useState([]);

  async function fetchProgress() {
    try {
      const { data } = await axios.get(
        `${server}/api/user/progress?course=${params.id}`,
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );

      setCompleted(data.courseProgressPercentage);
      setCompletedLec(data.completedLectures);
      setLectLength(data.allLectures);
      setProgress(data.progress);
    } catch (error) {
      console.log(error);
    }
  }

  const addProgress = async (id) => {
    try {
      const { data } = await axios.post(
        `${server}/api/user/progress?course=${params.id}&lectureId=${id}`,
        {},
        {
          headers: {
            token: localStorage.getItem("token"),
          },
        }
      );
      console.log(data.message);
      fetchProgress();
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    fetchLectures();
    fetchProgress();
  }, []);
  return (
    <>
      {loading ? (
        <Loading />
      ) : (
        <>
          <main className="lecture-shell">
            <section className="lecture-topbar">
              <div><span>COURSE PLAYER</span><h1>Learning classroom</h1></div>
              <div className="course-progress"><div><strong>{completed || 0}% complete</strong><small>{completedLec || 0} of {lectLength || 0} lectures</small></div><progress value={completed || 0} max={100} /></div>
            </section>
            <div className="lecture-page">
            <section className="lecture-player">
              {lecLoading ? (
                <Loading />
              ) : (
                <>
                  {lecture.video ? (
                    <>
                      <video
                        src={`${server}/${lecture.video}`}
                        width={"100%"}
                        controls
                        controlsList="nodownload noremoteplayback"
                        disablePictureInPicture
                        disableRemotePlayback
                        autoPlay
                        onEnded={() => addProgress(lecture._id)}
                      ></video>
                      <div className="lecture-details"><span>NOW PLAYING</span><h2>{lecture.title || "Untitled lecture"}</h2><p>{lecture.description || "No description available."}</p></div>
                    </>
                  ) : (
                    <div className="select-lecture"><span><FaPlay /></span><h2>Select a lecture</h2><p>Choose a lesson from the playlist to start learning.</p></div>
                  )}
                </>
              )}
            </section>
            <aside className="lecture-sidebar">
              <div className="playlist-heading"><div><h2>Course content</h2><p>{lectures.length} lectures</p></div>
              {user && user.role === "admin" && (
                <button className="add-lecture-btn" onClick={() => setShow(!show)}>
                  {show ? <IoClose /> : <FaPlus />} {show ? "Close" : "Add"}
                </button>
              )}
              </div>

              {show && (
                <div className="lecture-form">
                  <h2>Add new lecture</h2>
                  <form onSubmit={submitHandler}>
                    <label htmlFor="lecture-title">Title</label>
                    <input
                      id="lecture-title"
                      type="text"
                      placeholder="Lecture title"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      required
                    />

                    <label htmlFor="lecture-description">Description</label>
                    <textarea
                      id="lecture-description"
                      placeholder="Short lesson description"
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      required
                    />

                    <label className="video-upload" htmlFor="lecture-video"><FaCloudUploadAlt /><strong>{video ? video.name : "Choose lecture video"}</strong><small>MP4 video recommended</small></label><input
                      id="lecture-video"
                      className="video-file-input"
                      type="file"
                      accept="video/*"
                      onChange={changeVideoHandler}
                      required
                    />

                    {videoPrev && (
                      <video
                        src={videoPrev}
                        className="video-preview"
                        controls
                      ></video>
                    )}

                    <button
                      disabled={btnLoading}
                      type="submit"
                      className="common-btn"
                    >
                      <FaPlus /> {btnLoading ? "Uploading..." : "Add Lecture"}
                    </button>
                  </form>
                </div>
              )}

              {lectures && lectures.length > 0 ? (
                lectures.map((e, i) => (
                  <div className="lecture-list" key={e._id}>
                    <div
                      onClick={() => fetchLecture(e._id)}
                      className={`lecture-number ${
                        lecture._id === e._id && "active"
                      }`}
                    >
                      <span className="lecture-index">{progress[0]?.completedLectures?.includes(e._id) ? <TiTick /> : i + 1}</span><span className="lecture-label"><strong>{e.title || `Lecture ${i + 1}`}</strong><small>Click to play</small></span>
                      {progress[0] &&
                        progress[0].completedLectures.includes(e._id) && (
                          <span className="completed-label">Done</span>
                        )}
                    </div>
                    {user && user.role === "admin" && (
                      <button
                        className="delete-lecture-btn"
                        onClick={() => deleteHandler(e._id)}
                      >
                        <FaTrash /> Delete
                      </button>
                    )}
                  </div>
                ))
              ) : (
                <div className="no-lectures"><FaBookOpen /><p>No lectures yet</p><small>Add the first lesson to this course.</small></div>
              )}
            </aside>
          </div>
          </main>
        </>
      )}
    </>
  );
};

export default Lecture;
