import React from "react";
import Register from "./pages/Authentication/Register";
import { Route, Routes } from "react-router-dom";
import Login from "./pages/Authentication/Login";
import Home from "./pages/Home/Home";
import NavBar from "./components/NavBar";
import HomeLayout from "./pages/Home/HomeLayout";
import AllPost from "./pages/AllPost";
import CreatePost from "./pages/CreatePost";
import Profile from "./components/Profile";

function App() {
  return (
    <div className="">
      <Routes>
        <Route path="/" element={<Register></Register>} />
        <Route path="/login" element={<Login></Login>} />

        <Route element={<HomeLayout></HomeLayout>}>
        <Route path="/home" element={<Home></Home>}></Route>
        <Route path="/allPost" element={<AllPost></AllPost>} />
        <Route path="/createPost" element={<CreatePost></CreatePost>} />
        <Route path="/profile" element={<Profile></Profile>}></Route>
        </Route>
      </Routes>
    </div>
  );
}

export default App;
