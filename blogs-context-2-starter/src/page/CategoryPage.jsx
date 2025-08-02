import React, { useContext } from 'react'
import {useNavigate} from 'react-router-dom';
import { useLocation } from 'react-router-dom';
import Pagination from '../components/Pagination';
import Header from '../components/Header';
import Blogs from '../components/Blogs';
import { AppContext } from '../context/AppContext';


const CategoryPage = props => {
    const navigate= useNavigate();
    const location = useLocation();
    const category = location.pathname.split("/").at(-1);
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
            <p>Blogs on {category}</p>
        </div>
        
        <div>
        <Blogs post ={posts}/>
        <Pagination/>
        </div>
    </div>
  )
}


export default CategoryPage