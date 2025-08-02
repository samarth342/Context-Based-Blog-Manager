import { useContext } from "react";
import { AppContext } from "../context/AppContext";
import Spinner from "./Spinner";
import { NavLink } from "react-router-dom";
export default function Blogs(props) {
  let posts = props.post;
  const {loading } = useContext(AppContext);

  return (
    <div className="flex flex-col gap-y-10 mt-[89px]">
      {
        loading ? (<Spinner/>) : (
          Array.isArray(posts) && posts.length > 0 ? (
            posts.map((post) => (
              <div key={post.id}>
                <NavLink to={`/blog/${post.id}`}>
                  <p>{post.title}</p>
                </NavLink>
                <p>By {post.author} on
                  <NavLink to={`/categories/${post.category.replaceAll(" ", "-")}`}>
                    {post.category}
                  </NavLink>
                </p>
                <p>Posted on {post.date}</p>
                <p>{post.content}</p>
                <div>
                  {Array.isArray(post.tags) && post.tags.length > 0 && post.tags.map((tag) => (
                    <NavLink key={tag} to={`/tags/${tag.replaceAll(" ", "-")}`}>
                      <p>{`#${tag}`}</p>
                    </NavLink>
                  ))}
                </div>
              </div>
            ))
          ) : (
            <p>No posts found.</p>
          )
        )
      }
    </div>
  );
}
