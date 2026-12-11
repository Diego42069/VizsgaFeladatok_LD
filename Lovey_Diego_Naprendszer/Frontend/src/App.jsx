import { Routes, Route } from "react-router-dom"

import Bolygok from "./pages/Bolygok"
import UjBolygo from "./pages/UjBolygo"
import Torles from "./pages/Torles"

function App() {

  return (

    <Routes>

      <Route
        path="/"
        element={<Bolygok />}
      />

      <Route
        path="/ujbolygo"
        element={<UjBolygo />}
      />

      <Route
        path="/torles"
        element={<Torles />}
      />

    </Routes>

  )

}

export default App