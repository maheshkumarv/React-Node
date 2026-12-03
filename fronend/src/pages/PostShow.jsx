import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";

export default function PostShow() {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useState("");
  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:5001/api/posts/${id}`).then((response) => {
      setTitle(response.data.data.title);
      setPosts(response.data.data.posts);
    });
  }, [id]);

  return (
    <>
      <Link
        to="/"
        className="mb-4 px-4 py-2 text-sm font-medium text-white bg-blue-700 rounded-lg hover:bg-blue-800 focus:outline-none focus:ring-4 focus:ring-blue-300 dark:bg-blue-600 dark:hover:bg-blue-700 dark:focus:ring-blue-800"
      >
        Back to Posts
      </Link>
      <br />
      <br />

      <div>
        <p>
          <strong>Title:</strong> {title}
        </p>
        <p>
          <strong>Body:</strong> {posts}
        </p>
      </div>
    </>
  );
}
