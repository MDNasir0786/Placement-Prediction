import { Link, useNavigate } from "react-router-dom";
import { useState } from "react";

function Register() {

  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: ""
  });


  const handleChange = (e) => {

    setForm({
      ...form,
      [e.target.name]: e.target.value
    });

  };


const handleSubmit = (e) => {

  e.preventDefault();

  localStorage.setItem(
    "registeredUser",
    JSON.stringify(form)
  );

  navigate("/login");
};


  return (

    <div className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">

      <form
        onSubmit={handleSubmit}
        className="w-full max-w-md bg-slate-900 border border-slate-800 p-8 rounded-2xl"
      >

        <h1 className="text-3xl font-bold">
          Create Account
        </h1>

        <p className="text-slate-400 mt-2">
          Start predicting your placement chances.
        </p>


        <input
          name="name"
          placeholder="Full Name"
          value={form.name}
          onChange={handleChange}
          required
          className="w-full mt-8 bg-slate-950 border border-slate-700 rounded-lg p-3"
        />


        <input
          name="email"
          type="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
          className="w-full mt-4 bg-slate-950 border border-slate-700 rounded-lg p-3"
        />


        <input
          name="password"
          type="password"
          placeholder="Password"
          value={form.password}
          onChange={handleChange}
          required
          className="w-full mt-4 bg-slate-950 border border-slate-700 rounded-lg p-3"
        />


        <button
          type="submit"
          className="w-full mt-6 bg-indigo-600 py-3 rounded-lg font-semibold"
        >
          Create Account
        </button>


        <p className="text-center text-slate-400 mt-6">

          Already have an account?

          <Link
            to="/login"
            className="text-indigo-400 ml-2"
          >
            Login
          </Link>

        </p>

      </form>

    </div>
  );
}

export default Register;