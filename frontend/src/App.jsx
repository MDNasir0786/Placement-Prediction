import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { PredictionProvider } from "./context/PredictionContext";

import Home from "./pages/Home";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Dashboard from "./pages/Dashboard";
import Prediction from "./pages/Prediction";
import Result from "./pages/Result";
import History from "./pages/History";
import Profile from "./pages/Profile";


function App() {

  return (

    <PredictionProvider>

      <BrowserRouter>

        <Routes>

          <Route
            path="/"
            element={<Home />}
          />

          <Route
            path="/login"
            element={<Login />}
          />

          <Route
            path="/register"
            element={<Register />}
          />

          <Route
            path="/dashboard"
            element={<Dashboard />}
          />

          <Route
            path="/prediction"
            element={<Prediction />}
          />

          <Route
            path="/result"
            element={<Result />}
          />

          <Route
            path="/history"
            element={<History />}
          />

          <Route
            path="/profile"
            element={<Profile />}
          />

        </Routes>

      </BrowserRouter>

    </PredictionProvider>
  );
}


export default App;