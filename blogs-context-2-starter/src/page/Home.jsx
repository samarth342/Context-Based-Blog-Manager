import React, { useContext } from 'react'
import Pagination from '../components/Pagination'
import Header from '../components/Header'
import Blogs from '../components/Blogs'
import { AppContext } from '../context/AppContext'
const Home = props => {
    const {posts}=useContext(AppContext)
  return (
    <div>
        <Header/>
        <div>
            <Blogs post ={posts}/>
            <Pagination/>
        </div>
    </div>
  )
}


export default Home