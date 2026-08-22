import { createContext, useContext, useEffect, useState } from "react";
import axios from "axios";
import { server } from "../main";
import toast, { Toaster } from "react-hot-toast";

const UserContext = createContext();
const REQUEST_TIMEOUT = 15000;

const getErrorMessage = (error) => {
  if (error.code === "ECONNABORTED") {
    return "Server is taking too long. Please make sure the backend is running and try again.";
  }

  return error.response?.data?.message || "Unable to connect to the server. Please try again.";
};

export const UserContextProvider = ({ children }) => {
  const [user, setUser] = useState([]);
  const [isAuth, setIsAuth] = useState(false);
  const [btnLoading, setBtnLoading] = useState(false);
  const [loading, setLoading] = useState(true);

  async function loginUser(email, password, navigate, fetchMyCourse) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/api/user/login`, {
        email,
        password,
      }, { timeout: REQUEST_TIMEOUT });

      toast.success(data.message);
      localStorage.setItem("token", data.token);
      setUser(data.user);
      setIsAuth(true);
      navigate("/account");
      void fetchMyCourse();
    } catch (error) {
      setIsAuth(false);
      toast.error(getErrorMessage(error));
    } finally {
      setBtnLoading(false);
    }
  }

  async function registerUser(name, email, password, navigate) {
    setBtnLoading(true);
    try {
      const { data } = await axios.post(`${server}/api/user/register`, {
        name,
        email,
        password,
      }, { timeout: REQUEST_TIMEOUT });

      toast.success(data.message);
      localStorage.setItem("activationToken", data.activationToken);

      if (data.devOtp) {
        localStorage.setItem("devOtp", data.devOtp);
        toast.success(`Development OTP: ${data.devOtp}`);
      } else {
        localStorage.removeItem("devOtp");
      }

      navigate("/verify");
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBtnLoading(false);
    }
  }

  async function verifyOtp(otp, navigate) {
    setBtnLoading(true);
    const activationToken = localStorage.getItem("activationToken");
    try {
      const { data } = await axios.post(`${server}/api/user/verify`, {
        otp,
        activationToken,
      }, { timeout: REQUEST_TIMEOUT });

      toast.success(data.message);
      navigate("/login");
      localStorage.clear();
    } catch (error) {
      toast.error(getErrorMessage(error));
    } finally {
      setBtnLoading(false);
    }
  }

  async function fetchUser() {
    const token = localStorage.getItem("token");

    if (!token) {
      setIsAuth(false);
      setUser([]);
      setLoading(false);
      return;
    }

    try {
      const { data } = await axios.get(`${server}/api/user/me`, {
        headers: {
          token,
        },
      });

      setIsAuth(true);
      setUser(data.user);
      setLoading(false);
    } catch (error) {
      localStorage.removeItem("token");
      setIsAuth(false);
      setUser([]);
      console.log(error);
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <UserContext.Provider
      value={{
        user,
        setUser,
        setIsAuth,
        isAuth,
        loginUser,
        btnLoading,
        loading,
        registerUser,
        verifyOtp,
        fetchUser,
      }}
    >
      {children}
      <Toaster />
    </UserContext.Provider>
  );
};

export const UserData = () => useContext(UserContext);
