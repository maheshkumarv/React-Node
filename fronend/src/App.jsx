import { Routes, Route } from "react-router-dom";
import PostIndex from "./pages/PostIndex";
import "./App.css";
import PostCreate from "./pages/PostCreate";
import PostEdit from "./pages/PostEdit";
import PostShow from "./pages/PostShow";

function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<PostIndex />}></Route>
        <Route path="/create" element={<PostCreate />}></Route>
        <Route path="/edit/:id" element={<PostEdit />}></Route>
        <Route path="/show/:id" element={<PostShow />}></Route>
      </Routes>
    </>
  );
}

export default App;
