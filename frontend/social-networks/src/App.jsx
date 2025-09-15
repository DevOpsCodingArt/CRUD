import { Route, Routes } from "react-router-dom";
import SignUP from "./Pages/SignUP";
import Login from "./Pages/Login";
import Posts from "./Pages/Posts";
import Users from "./Pages/Users";
import Home from "./Pages/Home";
import Header from "./Components/Header";
import CreatePost from "./Pages/CreatePost";

const routes = (
  <Routes>
    <Route path="/" element={<Home />} />
    <Route path="/signup" element={<SignUP />} />
    <Route path="/login" element={<Login />} />
    <Route path="/posts" element={<Posts />} />
    <Route path="/users" element={<Users />} />
    <Route path="/create-post" element={<CreatePost />} />
  </Routes>
);

function App() {
  return (
    <div className="width-full min-h-screen" data-theme="light">
      <Header></Header>
      {routes}
    </div>
  );
}

export default App;
