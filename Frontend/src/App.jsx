import React from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import Home from './Pages/Home'
import Login from './Pages/Login'
import Register from './Pages/Register'
import Navbar from './Components/Navbar'
import About from "./Pages/About"
import Footer from './Components/Footer'
import Profile from './Pages/Profile'
import Dashboard from './Components/Dashboard'
import FavoriteBlogs from './Components/FavoriteBlogs'
import LikedBlogs from './Components/LikedBlogs'
import MyBlogs from './Components/MyBlogs'
import Blogs from './Pages/Blogs'
import SingleBlog from './Pages/SingleBlog'
import Admin from './Pages/Admin/admin'
import Create from './Pages/Create'
import CategoryBlog from './Pages/CategoryBlog'

const App = () => {
  return (
    <Router>
      <Routes>

        <Route path="/" element={<Home/>}/>
        <Route path="/register" element={<Register/>}/>
        <Route path="/login" element={<Login/>}/>
        
        <Route path="/categoryblog/:category" element={<><Navbar/><CategoryBlog/><Footer/></>}/>
        <Route path="/blogs" element={<><Navbar/><Blogs/><Footer/></>}/>
        <Route path="/blogs/:id" element={<><Navbar/><SingleBlog/><Footer/></>}/>
        <Route path="/create" element={<><Navbar/><Create/><Footer/></>}/>
        <Route path="/about" element={<><Navbar/><About/><Footer/></>}/>

        <Route path="/admin" element={<><Navbar/><Admin/><Footer/></>}/>

        {/* Nested Profile Routes */}
        <Route path="/profile" element={<><Navbar/><Profile/><Footer/></>}>
          <Route index element={<Dashboard/>}/>
          <Route path="myblogs" element={<MyBlogs/>}/>
          <Route path="favoriteblogs" element={<FavoriteBlogs/>}/>
          <Route path="likedblogs" element={<LikedBlogs/>}/>
        </Route>

      </Routes>
    </Router>
  )
}

export default App