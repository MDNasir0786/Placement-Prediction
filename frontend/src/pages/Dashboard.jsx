import { Link } from "react-router-dom";
import {
  BrainCircuit,
  TrendingUp,
  Target,
  BriefcaseBusiness,
} from "lucide-react";

import AppLayout from "../components/AppLayout";
import { usePrediction } from "../context/PredictionContext";


function Dashboard() {

  const {
    studentData,
    prediction,
  } = usePrediction();


  return (

    <AppLayout>

      <div className="p-5 md:p-8 max-w-7xl mx-auto">


        {/* Header */}

        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-5">

          <div>

            <p className="text-slate-400">
              Welcome back 👋
            </p>

            <h1 className="text-3xl font-bold mt-1">

              {studentData.name || "Student"}

            </h1>

          </div>


          <Link
            to="/prediction"
            className="bg-indigo-600 hover:bg-indigo-700 px-5 py-3 rounded-xl flex items-center justify-center gap-2"
          >

            <BrainCircuit size={19} />

            New Prediction

          </Link>

        </div>


        {/* Stats */}

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-8">


          <Stat
            title="Placement Probability"
            value={
              prediction
                ? `${prediction.probability}%`
                : "--"
            }
            icon={Target}
          />


          <Stat
            title="Model Prediction"
            value={
              prediction
                ? prediction.result
                : "--"
            }
            icon={TrendingUp}
          />


          <Stat
            title="Projects"
            value={
              studentData.projects || 0
            }
            icon={BriefcaseBusiness}
          />


          <Stat
            title="Internship"
            value={
              Number(studentData.internship) > 0
                ? "Yes"
                : "No"
            }
            icon={BrainCircuit}
          />

        </div>


        {/* Main Grid */}

        <div className="grid lg:grid-cols-3 gap-6 mt-6">


          {/* Prediction */}

          <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6">


            <div className="flex justify-between">

              <div>

                <h2 className="text-xl font-bold">
                  Latest Prediction
                </h2>

                <p className="text-sm text-slate-500 mt-1">
                  Your latest AI placement analysis
                </p>

              </div>


              {prediction && (

                <span className="text-sm text-slate-500">
                  {prediction.date}
                </span>

              )}

            </div>


            {prediction ? (

              <div className="mt-8 flex flex-col sm:flex-row items-center gap-8">


                <div className="w-40 h-40 rounded-full border-[12px] border-indigo-500/20 flex items-center justify-center">

                  <div className="text-center">

                    <p className="text-4xl font-bold">
                      {prediction.probability}%
                    </p>

                    <p className="text-xs text-slate-500">
                      Probability
                    </p>

                  </div>

                </div>


                <div>

                  <span className={`px-4 py-2 rounded-full ${
                    prediction.prediction === 1
                      ? "bg-green-500/10 text-green-400"
                      : "bg-red-500/10 text-red-400"
                  }`}>

                    {prediction.result}

                  </span>


                  <Link
                    to="/result"
                    className="inline-block mt-5 text-indigo-400 hover:text-indigo-300"
                  >
                    View Detailed Result →
                  </Link>

                </div>

              </div>

            ) : (

              <div className="py-16 text-center">

                <BrainCircuit
                  size={45}
                  className="mx-auto text-slate-600"
                />

                <p className="text-slate-400 mt-4">
                  You haven't made a prediction yet.
                </p>


                <Link
                  to="/prediction"
                  className="inline-block mt-5 bg-indigo-600 px-6 py-3 rounded-xl"
                >
                  Make First Prediction
                </Link>

              </div>

            )}

          </div>


          {/* Profile Summary */}

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6">

            <h2 className="text-xl font-bold">
              Profile
            </h2>


            <div className="space-y-5 mt-7">

              <ProfileItem
                label="CGPA"
                value={studentData.cgpa || "--"}
              />

              <ProfileItem
                label="Aptitude Score"
                value={
                  studentData.aptitudeScore
                    ? `${studentData.aptitudeScore}/100`
                    : "--"
                }
              />

              <ProfileItem
                label="Communication"
                value={
                  studentData.communicationSkills
                    ? `${studentData.communicationSkills}/100`
                    : "--"
                }
              />

              <ProfileItem
                label="Projects"
                value={studentData.projects || 0}
              />

            </div>


            <Link
              to="/profile"
              className="block text-center mt-7 border border-slate-700 hover:bg-slate-800 py-3 rounded-xl"
            >
              View Profile
            </Link>

          </div>

        </div>

      </div>

    </AppLayout>
  );
}


function Stat({
  title,
  value,
  icon: Icon,
}) {

  return (

    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5">

      <div className="flex justify-between">

        <p className="text-sm text-slate-500">
          {title}
        </p>

        <Icon
          size={19}
          className="text-indigo-400"
        />

      </div>

      <p className="text-2xl font-bold mt-4">
        {value}
      </p>

    </div>
  );
}


function ProfileItem({ label, value }) {

  return (

    <div>

      <p className="text-sm text-slate-500">
        {label}
      </p>

      <p className="font-semibold mt-1">
        {value}
      </p>

    </div>
  );
}


export default Dashboard;