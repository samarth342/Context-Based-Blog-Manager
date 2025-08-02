import React, { useEffect } from 'react'
import PropTypes from 'prop-types'
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
import { useLocation,useNavigate} from 'react-router-dom';
import Header from '../components/Header';
import Blogs from '../components/Blogs';
import Spinner from '../components/Spinner';
import { useState } from 'react';

const BlogPage = props => {
    const location = useLocation();
    const{loading,setLoading} =useContext(AppContext);
    const blogId = location.pathname.split("/").at(-1);
    const newurl= "https://codehelp-apis.vercel.app/api/";
    const [currblog,setcurrblog]=useState(null);
    const [relblog,setrelblog]=useState([]);
    const navigate = useNavigate();

    async function fetchblogpage() {
        setLoading(true);
        let url = `${newurl}get-blog?blogId=${blogId}`;
        try {
            const resp = await fetch(url);
            const data = await resp.json();
            console.log("Fetched Blog Data:", data);
            setcurrblog(data.blog);
            setrelblog(data.relatedBlogs);
        } catch (err) {
            console.log("Error fetching blog:", err);
            setcurrblog(null);
            setrelblog([]);
        }
        setLoading(false);
    }
    useEffect(()=>{
        if (blogId) {
            fetchblogpage();
          }
    },[location.pathname]);

  return (
    <div>
      <Header />
      {loading ? (
        <Spinner />
      ) : (
        <>
          <button onClick={() => navigate(-1)}>Back</button>
          <br />
          <hr />
          {/* Debug: Show current blog data in console and on screen */}
          {console.log("Current Blog:", currblog)}
          {currblog ? (
            <Blogs post={[currblog]} />
          ) : (
            <p>No post found.</p>
          )}
          <p>Related Blogs</p>
          {/* Debug: Show related blogs in console */}
          {console.log("Related Blogs:", relblog)}
          {Array.isArray(relblog) && relblog.length > 0 ? (
            relblog.map((blog) => (
              <Blogs key={blog.id} post={[blog]} />
            ))
          ) : (
            <p>No related blogs found.</p>
          )}
        </>
      )}
    </div>
  )
}


export default BlogPage