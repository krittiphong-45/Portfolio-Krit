import { Route, Routes } from "react-router-dom";
import Layout from "./components/Layout.jsx";
import About from "./view/About.jsx";
import Home from "./view/Home.jsx";
import Project from "./view/Project.jsx";

const App = () => {
  return (
    <Routes>
      {/* Main layout */}
      <Route path="/" element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
      </Route>

      {/* 404 */}
      <Route
        path="*"
        element={
          <div className="min-h-screen flex justify-center items-center bg-red-300">
            <h1 className="font-bold">404 - Page Not Found 😭😭</h1>
          </div>
        }
      />
    </Routes>
  );
};

export default App;
