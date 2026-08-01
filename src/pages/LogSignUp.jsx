import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast, ToastContainer } from "react-toastify";
import { googleLoginApi, loginApi, registerApi } from "../services/allApis";
import { GoogleLogin } from "@react-oauth/google";
import { jwtDecode } from "jwt-decode";

const LogSignUp = ({ signup }) => {
  const navigate = useNavigate();

  const [userDetails, setUserDetails] = useState({
    username: "",
    email: "",
    password: "",
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);

  const validateForm = () => {
    let tempErrors = {};

    if (signup && !userDetails.username.trim()) {
      tempErrors.username = "Username is required";
    }

    if (!userDetails.email.trim()) {
      tempErrors.email = "Email is required";
    } else if (!/^\S+@\S+\.\S+$/.test(userDetails.email)) {
      tempErrors.email = "Invalid email format";
    }

    if (!userDetails.password.trim()) {
      tempErrors.password = "Password is required";
    } else if (userDetails.password.length < 6) {
      tempErrors.password = "Password must be at least 6 characters long";
    }

    setErrors(tempErrors);
    return Object.keys(tempErrors).length === 0; 
  };

  const handleSignUp = async () => {
    if (!validateForm()) return;
    setLoading(true);
    const { username, email, password } = userDetails;

    const result = await registerApi({ username, email, password });
  
    if (result?.status === 200){
      toast.success("Register successful!");
      setUserDetails({ username: "", email: "", password: "" });
      navigate("/login");
    } else {
      toast.error(result?.response?.data || "Something went wrong");
    }
    setLoading(false);
  };

  const handleLogin = async () => {
    if (!validateForm()) return;

    setLoading(true);
    const { email, password } = userDetails;

    const result = await loginApi({ email, password });

    if (result?.status === 200) {
      toast.success("Login successful!");

      sessionStorage.setItem(
        "existingUser",
        JSON.stringify(result.data.existingUser)
      );
      sessionStorage.setItem("token", result.data.token);
      
      setTimeout(() => {
        if (result.data.existingUser.email === "adminite@gmail.com") {
          navigate("/admin-dshbrd");
        } else {
          navigate("/user-home");
        }
      }, 2000);
    } else {
      toast.error(result?.response?.data || "Something went wrong");
    }

    setLoading(false);
  };

  const handleGoogleLogin = async(credentialResponse) => {
  const details = jwtDecode(credentialResponse.credential);

    const result = await googleLoginApi({
      username: details.name,
      email: details.email,
      password: "gpassword",
      photo: details.picture,
    });

    if (result.status === 200) {
      toast.success("Login successful!");

      sessionStorage.setItem(
        "existingUser",
        JSON.stringify(result.data.existingUser)
      );
      sessionStorage.setItem("token", result.data.token);

      setTimeout(() => {
        if (result.data.existingUser.email === "adminint@gmail.com") {
          navigate("/admin-home");
        } else {
          navigate("/user-home");
        }
      }, 2000);
    } else {
      toast.error("Google login failed");
    }
  };

  return (
    <div
      className="min-h-screen bg-cover bg-center flex flex-col"
      style={{
        backgroundImage:
          "url('https://i.pinimg.com/736x/99/59/f6/9959f6607c0344aec8942d382f30848a.jpg')",
      }}
    >
      <h1 className="text-center text-3xl md:text-4xl font-bold mb-6 p-6 md:p-10 text-white drop-shadow-lg">
        Welcome to DreamNest
      </h1>

      <div className="flex justify-center px-4">
        <div className="w-full max-w-md bg-white shadow rounded-xl p-6 md:p-10 mb-10">
          <h1 className="text-center text-2xl md:text-4xl font-bold mb-6">
            {signup ? "Sign Up" : "Login"}
          </h1>

          {signup && (
            <div className="mb-3">
              <input
                type="text"
                placeholder="Name"
                value={userDetails.username}
                className="border w-full rounded p-2"
                onChange={(e) =>
                  setUserDetails({
                    ...userDetails,
                    username: e.target.value,
                  })
                }
              />
              {errors.username && (
                <p className="text-red-600 text-sm">{errors.username}</p>
              )}
            </div>
          )}

          <div className="mb-3">
            <input
              type="text"
              placeholder="Email"
              value={userDetails.email}
              className="border w-full rounded p-2"
              onChange={(e) =>
                setUserDetails({ ...userDetails, email: e.target.value })
              }
            />
            {errors.email && (
              <p className="text-red-600 text-sm">{errors.email}</p>
            )}
          </div>

          <div className="mb-3">
            <input
              type="password"
              placeholder="Password"
              value={userDetails.password}
              className="border w-full rounded p-2"
              onChange={(e) =>
                setUserDetails({ ...userDetails, password: e.target.value })
              }
            />
            {errors.password && (
              <p className="text-red-600 text-sm">{errors.password}</p>
            )}
          </div>

          <button
            disabled={loading}
            className={`w-full p-2 rounded text-white ${
              loading ? "bg-gray-500" : "bg-gray-800"
            }`}
            onClick={signup ? handleSignUp : handleLogin}
          >
            {loading ? "Please wait..." : signup ? "Sign Up" : "Login"}
          </button>


          {!signup && <p className="text-center text-lg mt-3">or</p>}

          {!signup && (
            <div className="mt-3">
              <GoogleLogin
                width={"300px"}
                onSuccess={handleGoogleLogin}
                onError={() => toast.error("Login Failed")}
              />
            </div>
          )}

          <p className="text-center text-sm mt-4">
            {signup ? (
              <>
                Already a user?{" "}
                <Link to="/login" className="text-blue-600 underline">
                  Login
                </Link>
              </>
            ) : (
              <>
                New here?{" "}
                <Link to="/signup" className="text-blue-600 underline">
                  Sign Up
                </Link>
              </>
            )}
          </p>
        </div>
      </div>

      <ToastContainer theme="colored" position="top-center" autoClose={2000} />
    </div>
  );
};

export default LogSignUp;
