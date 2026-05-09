<<<<<<< HEAD
import React, { useEffect } from "react";
import { Routes, Route } from "react-router-dom";
import { useAuth } from "@clerk/clerk-react";

import Home from "./pages/Home";
import Layout from "./pages/Layout";
import Dashboard from "./pages/Dashboard";
import WriteArticle from "./pages/WriteArticle";
import BlogTitles from "./pages/BlogTitles";
import GenerateImages from "./pages/GenerateImages";
import RemoveBackground from "./pages/RemoveBackground";
import RemoveObject from "./pages/RemoveObject";
import ReviewResume from "./pages/ReviewResume";
import Community from "./pages/Community";

const App = () => {
  const { getToken, isLoaded, isSignedIn } = useAuth();

  useEffect(() => {
    // 🚨 Wait until Clerk is ready AND user is signed in
    if (!isLoaded || !isSignedIn) return;

    const fetchToken = async () => {
      const token = await getToken();
      console.log("TOKEN:", token);
    };

    fetchToken();
  }, [isLoaded, isSignedIn]);

  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />

        <Route path="/ai" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="write-article" element={<WriteArticle />} />
          <Route path="blog-titles" element={<BlogTitles />} />
          <Route path="generate-images" element={<GenerateImages />} />
          <Route path="remove-background" element={<RemoveBackground />} />
          <Route path="remove-object" element={<RemoveObject />} />
          <Route path="review-resume" element={<ReviewResume />} />
          <Route path="community" element={<Community />} />
        </Route>
      </Routes>
    </div>
  );
};

export default App;
=======
import React from 'react'

const App = () => {
  return (
    <div>
      
    </div>
  )
}

export default App
>>>>>>> 881c5fab4014bcaeb1f8bae9e456a17dcadcc16f
