import AppLayout from "../components/AppLayout";
import { usePrediction } from "../context/PredictionContext";


function Profile() {

  const {
    studentData,
  } = usePrediction();


  return (

    <AppLayout>

      <div className="p-5 md:p-8 max-w-5xl mx-auto">


        <h1 className="text-3xl font-bold">
          My Profile
        </h1>

        <p className="text-slate-400 mt-1">
          Your information used for placement prediction.
        </p>


        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 md:p-8 mt-8">


          <div className="flex items-center gap-5 pb-7 border-b border-slate-800">

            <div className="w-20 h-20 bg-indigo-600 rounded-full flex items-center justify-center text-2xl font-bold">

              {studentData.name
                ? studentData.name.charAt(0).toUpperCase()
                : "S"
              }

            </div>


            <div>

              <h2 className="text-2xl font-bold">
                {studentData.name || "Student"}
              </h2>

              <p className="text-slate-500">
                {studentData.email || "No email added"}
              </p>

            </div>

          </div>


          <div className="grid md:grid-cols-2 gap-5 mt-8">

            <Info
              label="CGPA"
              value={studentData.cgpa}
            />

            <Info
              label="Aptitude Score (out of 100)"
              value={studentData.aptitudeScore}
            />

            <Info
              label="Communication Skills (out of 100)"
              value={studentData.communicationSkills}
            />

            <Info
              label="Internship"
              value={
                Number(studentData.internship)
                  ? "Completed"
                  : "Not Completed"
              }
            />

            <Info
              label="Projects"
              value={studentData.projects}
            />

          </div>

        </div>

      </div>

    </AppLayout>
  );
}


function Info({
  label,
  value,
}) {

  return (

    <div className="bg-slate-950 rounded-xl p-5">

      <p className="text-sm text-slate-500">
        {label}
      </p>

      <p className="text-lg font-semibold mt-2">
        {value || "--"}
      </p>

    </div>
  );
}


export default Profile;