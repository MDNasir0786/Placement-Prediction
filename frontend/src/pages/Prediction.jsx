import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { BrainCircuit } from "lucide-react";

import AppLayout from "../components/AppLayout";
import { usePrediction } from "../context/PredictionContext";


function Prediction() {

  const navigate = useNavigate();

  const {
    studentData,
    updateStudentData,
    generatePrediction,
  } = usePrediction();

  const [loading, setLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");


  const handleChange = (e) => {

    const {
      name,
      value,
    } = e.target;


    updateStudentData({
      [name]: value,
    });

  };


const handleSubmit = async (e) => {

  e.preventDefault();

  setLoading(true);
  setErrorMessage("");

  try {

    await generatePrediction();

    navigate("/result");

  } catch (error) {

    console.error(error);
    setErrorMessage(error.message);

  } finally {

    setLoading(false);

  }
};


  return (

    <AppLayout>

      <div className="p-5 md:p-8 max-w-4xl mx-auto">


        {/* Header */}

        <div>

          <div className="w-12 h-12 bg-indigo-500/10 rounded-xl flex items-center justify-center">

            <BrainCircuit
              className="text-indigo-400"
            />

          </div>


          <h1 className="text-3xl font-bold mt-5">
            Placement Prediction
          </h1>

          <p className="text-slate-400 mt-2">
            Enter your details to estimate your placement chances.
          </p>

        </div>


        {/* Form */}

        <form
          onSubmit={handleSubmit}
          className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 mt-8"
        >


          <div className="grid md:grid-cols-2 gap-6">


            <Input
              label="Full Name"
              name="name"
              value={studentData.name}
              onChange={handleChange}
              placeholder="Enter your name"
              type="text"
            />


            <Input
              label="Email"
              name="email"
              value={studentData.email}
              onChange={handleChange}
              placeholder="example@gmail.com"
              type="email"
            />


            <Input
              label="CGPA"
              name="cgpa"
              value={studentData.cgpa}
              onChange={handleChange}
              placeholder="Example: 8.2"
              type="number"
              min="0"
              max="10"
              step="0.01"
            />


            <Input
              label="Aptitude Score (out of 100)"
              name="aptitudeScore"
              value={studentData.aptitudeScore}
              onChange={handleChange}
              placeholder="0 - 100"
              type="number"
              min="0"
              max="100"
            />


            <Input
              label="Communication Skills (out of 100)"
              name="communicationSkills"
              value={studentData.communicationSkills}
              onChange={handleChange}
              placeholder="0 - 100"
              type="number"
              min="0"
              max="100"
            />


            <div>

              <label className="block text-sm text-slate-300 mb-2">
                Internship
              </label>

              <select
                name="internship"
                value={studentData.internship}
                onChange={handleChange}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500"
              >

                <option value="0">
                  No Internship
                </option>

                <option value="1">
                  Internship Completed
                </option>

              </select>

            </div>


            <Input
              label="Number of Projects"
              name="projects"
              value={studentData.projects}
              onChange={handleChange}
              placeholder="Example: 3"
              type="number"
              min="0"
              max="20"
            />

          </div>


          {/* Info */}

          <div className="mt-8 bg-indigo-500/5 border border-indigo-500/20 rounded-xl p-5">

            <p className="font-medium">
              🤖 How does the prediction work?
            </p>

            <p className="text-sm text-slate-400 mt-2">
              Your CGPA, aptitude, communication,
              internship experience and projects are
              analyzed by the placement prediction model.
            </p>

          </div>

          {errorMessage && (
            <p role="alert" className="mt-5 text-sm text-red-400">
              {errorMessage}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-8 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 py-4 rounded-xl font-semibold"
          >

            {loading
              ? "Analyzing Profile..."
              : "Predict My Placement"
            }

          </button>

        </form>

      </div>

    </AppLayout>
  );
}


function Input({
  label,
  name,
  value,
  onChange,
  placeholder,
  type,
  min,
  max,
  step,
}) {

  return (

    <div>

      <label className="block text-sm text-slate-300 mb-2">
        {label}
      </label>

      <input
        name={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        type={type}
        min={min}
        max={max}
        step={step}
        required
        className="w-full bg-slate-950 border border-slate-700 rounded-xl px-4 py-3 outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500"
      />

    </div>
  );
}


export default Prediction;