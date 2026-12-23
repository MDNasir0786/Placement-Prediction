import { Link } from "react-router-dom";
import {
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  BrainCircuit,
} from "lucide-react";

import AppLayout from "../components/AppLayout";
import { usePrediction } from "../context/PredictionContext";


function Result() {

  const {
    prediction,
    studentData,
  } = usePrediction();


  if (!prediction) {

    return (

      <AppLayout>

        <div className="p-8 text-center">

          <BrainCircuit
            size={50}
            className="mx-auto text-slate-600"
          />

          <h2 className="text-2xl font-bold mt-5">
            No Prediction Available
          </h2>

          <Link
            to="/prediction"
            className="inline-block mt-5 bg-indigo-600 px-6 py-3 rounded-xl"
          >
            Make Prediction
          </Link>

        </div>

      </AppLayout>
    );
  }


  const isPlaced = prediction.prediction === 1;


  return (

    <AppLayout>

      <div className="p-5 md:p-8 max-w-6xl mx-auto">


        {/* Header */}

        <div className="text-center">

          <p className="text-indigo-400 font-medium">
            AI ANALYSIS COMPLETE
          </p>

          <h1 className="text-3xl md:text-4xl font-bold mt-3">
            Your Placement Prediction
          </h1>

          <p className="text-slate-400 mt-2">
            Here's the analysis for {studentData.name || "you"}.
          </p>

        </div>


        {/* Score */}

        <div className="bg-slate-900 border border-slate-800 rounded-3xl p-8 mt-10 text-center">


          <div className="mx-auto w-52 h-52 rounded-full border-[16px] border-indigo-500/20 flex items-center justify-center">

            <div>

              <p className="text-5xl font-bold text-indigo-400">
                {prediction.probability}%
              </p>

              <p className="text-sm text-slate-500 mt-1">
                Placement Probability
              </p>

            </div>

          </div>


          <div className="mt-7">

            {isPlaced ? (

              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-green-500/10 text-green-400">

                <CheckCircle2 size={18} />

                {prediction.result}

              </div>

            ) : (

              <div className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-yellow-500/10 text-yellow-400">

                <AlertTriangle size={18} />

                {prediction.result}

              </div>

            )}

          </div>

        </div>


        {/* Cards */}

        <div className="grid md:grid-cols-2 gap-5 mt-6">


          <ResultCard
            title="Model Prediction"
            value={prediction.result}
            icon={TrendingUp}
          />


          <ResultCard
            title="Prediction Date"
            value={prediction.date}
            icon={BrainCircuit}
          />

        </div>


        {/* Profile */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mt-6">

          <h2 className="text-xl font-bold">
            Profile Used for Prediction
          </h2>


          <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-4 mt-6">

            <ProfileStat
              label="CGPA"
              value={studentData.cgpa}
            />

            <ProfileStat
              label="Aptitude (out of 100)"
              value={studentData.aptitudeScore}
            />

            <ProfileStat
              label="Communication (out of 100)"
              value={studentData.communicationSkills}
            />

            <ProfileStat
              label="Internship"
              value={
                Number(studentData.internship)
                  ? "Yes"
                  : "No"
              }
            />

            <ProfileStat
              label="Projects"
              value={studentData.projects}
            />

          </div>

        </div>


        {/* Recommendations */}

        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 mt-6">

          <h2 className="text-xl font-bold">
            How Can You Improve?
          </h2>

          <div className="space-y-3 mt-5">


            {Number(studentData.cgpa) < 7.5 && (

              <Recommendation>
                Focus on improving your academic performance.
              </Recommendation>

            )}


            {Number(studentData.aptitudeScore) < 70 && (

              <Recommendation>
                Practice quantitative aptitude and logical reasoning.
              </Recommendation>

            )}


            {Number(studentData.communicationSkills) < 70 && (

              <Recommendation>
                Improve communication and interview skills.
              </Recommendation>

            )}


            {!Number(studentData.internship) && (

              <Recommendation>
                Try to complete at least one internship.
              </Recommendation>

            )}


            {Number(studentData.projects) < 2 && (

              <Recommendation>
                Build more practical projects for your portfolio.
              </Recommendation>

            )}


            {Number(studentData.cgpa) >= 7.5 &&
              Number(studentData.aptitudeScore) >= 70 &&
              Number(studentData.communicationSkills) >= 70 &&
              Number(studentData.internship) &&
              Number(studentData.projects) >= 2 && (

                <Recommendation>
                  Your profile is looking strong. Focus on interview preparation and DSA.
                </Recommendation>

              )}

          </div>

        </div>


        {/* Buttons */}

        <div className="flex flex-col sm:flex-row gap-4 mt-8">

          <Link
            to="/prediction"
            className="flex-1 text-center bg-indigo-600 hover:bg-indigo-700 py-3 rounded-xl"
          >
            Predict Again
          </Link>

          <Link
            to="/history"
            className="flex-1 text-center border border-slate-700 hover:bg-slate-800 py-3 rounded-xl"
          >
            View History
          </Link>

        </div>

      </div>

    </AppLayout>
  );
}


function ResultCard({
  title,
  value,
  icon: Icon,
}) {

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

      <Icon
        size={20}
        className="text-indigo-400"
      />

      <p className="text-slate-500 text-sm mt-5">
        {title}
      </p>

      <p className="text-2xl font-bold mt-1">
        {value}
      </p>

    </div>
  );
}


function ProfileStat({
  label,
  value,
}) {

  return (

    <div className="bg-slate-950 rounded-xl p-4">

      <p className="text-xs text-slate-500">
        {label}
      </p>

      <p className="font-bold mt-2">
        {value || "--"}
      </p>

    </div>
  );
}


function Recommendation({ children }) {

  return (

    <div className="bg-slate-950 border border-slate-800 p-4 rounded-xl">

      💡 {children}

    </div>
  );
}


export default Result;