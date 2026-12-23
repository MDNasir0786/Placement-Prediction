import { createContext, useContext, useEffect, useState } from "react";

const PredictionContext = createContext();
const API_URL =
  import.meta.env.VITE_API_URL || "https://placement-prediction-7efg.onrender.com";

const defaultStudent = {
  name: "",
  email: "",
  cgpa: "",
  aptitudeScore: "",
  communicationSkills: "",
  internship: 0,
  projects: 0,
};

export function PredictionProvider({ children }) {

  const [studentData, setStudentData] = useState(() => {
    const saved = localStorage.getItem("studentData");

    return saved
      ? JSON.parse(saved)
      : defaultStudent;
  });

  const [prediction, setPrediction] = useState(() => {
    const saved = localStorage.getItem("latestPrediction");

    return saved
      ? JSON.parse(saved)
      : null;
  });

  const [history, setHistory] = useState(() => {
    const saved = localStorage.getItem("predictionHistory");

    return saved
      ? JSON.parse(saved)
      : [];
  });


  // Save student data
  useEffect(() => {

    localStorage.setItem(
      "studentData",
      JSON.stringify(studentData)
    );

  }, [studentData]);


  // Save latest prediction
  useEffect(() => {

    if (prediction) {
      localStorage.setItem(
        "latestPrediction",
        JSON.stringify(prediction)
      );
    }

  }, [prediction]);


  // Save history
  useEffect(() => {

    localStorage.setItem(
      "predictionHistory",
      JSON.stringify(history)
    );

  }, [history]);


  const updateStudentData = (data) => {

    setStudentData((previous) => ({
      ...previous,
      ...data,
    }));

  };


  const generatePrediction = async () => {
    const response = await fetch(`${API_URL}/api/predict`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        CGPA: Number(studentData.cgpa),
        AptitudeScore: Number(studentData.aptitudeScore),
        CommunicationSkills: Number(studentData.communicationSkills),
        Internship: Number(studentData.internship),
        Projects: Number(studentData.projects),
      }),
    });

    const result = await response.json();

    if (!response.ok) {
      throw new Error(result.detail || "The prediction request failed.");
    }

    const predictionResult = {
      id: Date.now(),
      prediction: result.prediction,
      result: result.result,
      probability: result.probability,
      date: new Date().toLocaleDateString(),
    };

    setPrediction(predictionResult);

    setHistory((previous) => [
      predictionResult,
      ...previous,
    ]);


    return predictionResult;
  };


  const clearHistory = () => {

    setHistory([]);

    localStorage.removeItem(
      "predictionHistory"
    );

  };


  return (
    <PredictionContext.Provider
      value={{
        studentData,
        updateStudentData,
        prediction,
        generatePrediction,
        history,
        clearHistory,
      }}
    >
      {children}
    </PredictionContext.Provider>
  );
}


// eslint-disable-next-line react-refresh/only-export-components
export function usePrediction() {

  return useContext(PredictionContext);

}