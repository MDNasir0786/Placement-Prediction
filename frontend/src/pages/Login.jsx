import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Login() {

  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

const handleSubmit = (e) => {

  e.preventDefault();

  localStorage.setItem("isLoggedIn", "true");

  navigate("/dashboard");
};

const handleGuestLogin = () => {
  localStorage.setItem("isLoggedIn", "true");
  localStorage.setItem(
    "studentData",
    JSON.stringify({
      name: "Guest User",
      email: "guest@example.com",
      cgpa: "8.5",
      aptitudeScore: "82",
      communicationSkills: "80",
      internship: 1,
      projects: 2,
    })
  );
  navigate("/dashboard");
};


  return (

    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-2xl"
      >

        <h1 className="text-3xl font-bold">
          Welcome Back
        </h1>

        <p className="text-slate-400 mt-2">
          Login to your PlacePredict account.
        </p>


        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          className="w-full mt-8 bg-slate-950 border border-slate-700 rounded-lg p-3"
        />


        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          className="w-full mt-4 bg-slate-950 border border-slate-700 rounded-lg p-3"
        />


        <button
          type="submit"
          className="w-full mt-6 bg-indigo-600 hover:bg-indigo-700 py-3 rounded-lg font-semibold"
        >
          Login
        </button>

        <button
          type="button"
          onClick={handleGuestLogin}
          className="w-full mt-3 border border-slate-600 bg-slate-800 hover:bg-slate-700 py-3 rounded-lg font-semibold text-slate-100"
        >
          Login as Guest
        </button>


        <p className="text-center text-slate-400 mt-6">

          Don't have an account?

          <Link
            to="/register"
            className="text-indigo-400 ml-2"
          >
            Register
          </Link>

        </p>

      </form>

    </div>
  );
}

export default Login;