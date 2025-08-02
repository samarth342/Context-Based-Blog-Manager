import React from 'react'
import { useNavigate } from "react-router-dom";
import { useLocation } from 'react-router-dom';
import Pagination from '../components/Pagination';
import Header from '../components/Header';
import Blogs from '../components/Blogs';
import { useContext } from 'react';
import { AppContext } from '../context/AppContext';
const TagPage = props => {
    const navigate = useNavigate();
    const location = useLocation();
    const tag = location.pathname.split("/").at(-1).replaceAll("-", " ");
    const {posts}=useContext(AppContext);
  return (
    <div>
        <Header/>
        <div>
            <button onClick={()=>{
                navigate(-1);
            }}>
                Back
            </button>
            <p>Blogs on {tag}</p>
        </div>
        <Blogs post ={posts}/>
        <Pagination/>
    </div>
  )
}


export default TagPage