# Placement Prediction API

The API loads `placement_model.pkl` from this directory and predicts placement
using this feature order: CGPA, aptitude score, communication skills,
internship (0 or 1), and number of projects.

## Run locally

From this directory, install the dependencies and start the API:

```powershell
python -m pip install -r requirements.txt
python -m uvicorn main:app --reload
```

The health endpoint is available at `http://localhost:8000/health`, and
predictions are accepted at `http://localhost:8000/api/predict`.

The frontend defaults to this backend URL. Set `VITE_API_URL` in the frontend
environment when the API is hosted elsewhere.
