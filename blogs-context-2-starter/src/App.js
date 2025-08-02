import "./App.css";
import { useContext, useEffect } from "react";
import { AppContext } from "./context/AppContext";
import BlogPage from "./page/BlogPage";
import CategoryPage from "./page/CategoryPage";
import Home from "./page/Home";
import TagPage from "./page/TagPage";
import { Routes, Route, useSearchParams, useLocation } from "react-router-dom"; 

export default function App() {
  const { fetchBlogPosts } = useContext(AppContext);

  const location = useLocation();
  const [searchParams,setSearchParams] = useSearchParams();

  useEffect(() => {
    const page = searchParams.get('page') ?? 1;
  
    if (location.pathname.includes("tags")) {
      const tag = location.pathname.split("/").at(-1)?.replaceAll("-", " ") || "";
      fetchBlogPosts(Number(page), tag);
    } else if (location.pathname.includes("categories")) {
      const category = location.pathname.split("/").at(-1)?.replaceAll("-", " ") || "";
      fetchBlogPosts(Number(page), category);
    } else {
      fetchBlogPosts(Number(page));
    }
  }, [location.pathname, location.search]);
  


  return (
      <Routes>
        <Route path="/" element={<Home/>}></Route>
        <Route path="/blog/:blogId" element={<BlogPage/>}></Route>
        <Route path="/categories/:category" element={<CategoryPage/>}></Route>
        <Route path="/tags/:tag" element={<TagPage/>}></Route>
      </Routes>
  );
}
