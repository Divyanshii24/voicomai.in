import { Routes, Route } from "react-router-dom";

import Layout from "./components/Layout";

import Home from "./pages/Home";
import Technology from "./pages/Technology";
import Solutions from "./pages/Solutions";
import Contact from "./pages/Contact";

import Blogs from "./pages/Blogs";
import BlogDetails from "./pages/BlogDetails";


function App() {

  return (

    <Layout>

      <Routes>


        {/* Main Pages */}

        <Route 
          path="/" 
          element={<Home />} 
        />


        <Route 
          path="/technology" 
          element={<Technology />} 
        />


        <Route 
          path="/solutions" 
          element={<Solutions />} 
        />


        <Route 
          path="/contact" 
          element={<Contact />} 
        />



        {/* Blog Section */}

        <Route 
          path="/blogs" 
          element={<Blogs />} 
        />


        <Route 
          path="/blogs/:id" 
          element={<BlogDetails />} 
        />


      </Routes>


    </Layout>

  );

}


export default App;