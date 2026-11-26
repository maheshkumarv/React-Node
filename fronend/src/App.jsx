import PostIndex from "../pages/PostIndex";
import "./App.css";
import { Routes, Route } from "react-router-dom";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<PostIndex />}></Route>
      </Routes>
    </>
  );
}

export default App;
