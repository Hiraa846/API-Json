import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Users from "./pages/Users";
import Photos from "./pages/Photos";
import Posts from "./pages/Posts";
import Albums from "./pages/Albums";
import Todos from "./pages/Todos";
import Comments from "./pages/Comments";

import PostDetails from "./pages/PostDetails";
import UserDetails from "./pages/UsersDetails";
import TodoDetails from "./pages/TodosDetails";

import Product from "./pages/Product";
import Login from "./pages/Login";
import Profile from "./pages/Profile";

function App() {
  return (
    <>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetails />} />

        <Route path="/photos" element={<Photos />} />

        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/:id" element={<PostDetails />} />

        <Route path="/albums" element={<Albums />} />

        <Route path="/todos" element={<Todos />} />
        <Route path="/todos/:id" element={<TodoDetails />} />

        <Route path="/comments" element={<Comments />} />

        <Route path="/product" element={<Product />} />

        <Route path="/login" element={<Login />} />

        <Route path="/profile" element={<Profile />} />
      </Routes>
    </>
  );
}

export default App;