import { Link } from "react-router-dom";
import {
  Trash2,
  TrendingUp,
} from "lucide-react";

import AppLayout from "../components/AppLayout";
import { usePrediction } from "../context/PredictionContext";


function History() {

  const {
    history,
    clearHistory,
  } = usePrediction();


  return (

    <AppLayout>

      <div className="p-5 md:p-8 max-w-6xl mx-auto">


        <div className="flex flex-col sm:flex-row sm:justify-between sm:items-center gap-4">

          <div>

            <h1 className="text-3xl font-bold">
              Prediction History
            </h1>

            <p className="text-slate-400 mt-1">
              Track your previous placement predictions.
            </p>

          </div>


          {history.length > 0 && (

            <button
              onClick={clearHistory}
              className="flex items-center justify-center gap-2 border border-red-500/30 text-red-400 px-4 py-2 rounded-xl hover:bg-red-500/10"
            >

              <Trash2 size={17} />

              Clear History

            </button>

          )}

        </div>


        {history.length === 0 ? (

          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-16 text-center mt-8">

            <TrendingUp
              size={45}
              className="mx-auto text-slate-600"
            />

            <h2 className="text-xl font-bold mt-5">
              No predictions yet
            </h2>

            <p className="text-slate-500 mt-2">
              Make your first prediction to see it here.
            </p>

            <Link
              to="/prediction"
              className="inline-block mt-6 bg-indigo-600 px-6 py-3 rounded-xl"
            >
              Start Prediction
            </Link>

          </div>

        ) : (

          <div className="space-y-4 mt-8">

            {history.map((item, index) => (

              <div
                key={item.id || index}
                className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-5"
              >

                <div>

                  <p className="text-sm text-slate-500">
                    Prediction #{history.length - index}
                  </p>

                  <p className="font-semibold mt-1">
                    {item.date}
                  </p>

                </div>


                <div className="flex items-center gap-8">

                  <div>

                    <p className="text-xs text-slate-500">
                      Probability
                    </p>

                    <p className="text-2xl font-bold text-indigo-400">
                      {item.probability}%
                    </p>

                  </div>


                  <div className={item.prediction === 1 ? "text-green-400" : "text-red-400"}>

                    <p className="text-xs text-slate-500">
                      Model Prediction
                    </p>

                    <p className="font-medium">
                      {item.result}
                    </p>

                  </div>

                </div>

              </div>

            ))}

          </div>

        )}

      </div>

    </AppLayout>
  );
}


export default History;