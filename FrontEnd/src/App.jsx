import { Routes, Route } from "react-router-dom";
import Dataset from "./pages/Dataset";

function App() {

  return (

    <Routes>

      <Route
        path="/pbl0203"
        element={<Dataset />}
      />

    </Routes>

  );

}

export default App;