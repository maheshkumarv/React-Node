import { useEffect, useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";
import axios from "axios";

export default function PostEdit() {
  const [title, setTitle] = useState("");
  const [posts, setPosts] = useState("");
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const { id } = useParams();

  useEffect(() => {
    axios.get(`http://localhost:5001/api/posts/${id}`).then((response) => {
      setTitle(response.data.data.title);
      setPosts(response.data.data.posts);
    });
  }, [id]);

  const submit = (e) => {
    e.preventDefault();

    setLoading(true);

    try {
      axios
        .put(`http://localhost:5001/api/posts/${id}`, {
          title: title,
          posts,
        })
        .then(() => navigate("/"));

      setTitle("");
      setPosts("");
    } catch (err) {
      console.error("Error:", err.response?.data || err.message);
    } finally {
      setLoading(false);
    }
  };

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

      <form onSubmit={submit} className="space-y-4 mt-4 max-w-md mx-auto">
        <h1 className="text-2xl font-bold mb-4">Edit Post</h1>
        <div className="grid gap-2">
          <label
            htmlFor="title"
            className="text-sm leading-none font-medium select-none peer-disabled:cursor"
          >
            Name:
          </label>
          <input
            id="title"
            name="title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            type="text"
            placeholder="Enter title"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <div className="grid gap-2">
          <label
            htmlFor="posts"
            className="text-sm leading-none font-medium select-none peer-disabled:cursor"
          >
            Body:
          </label>
          <textarea
            id="posts"
            name="posts"
            value={posts}
            onChange={(e) => setPosts(e.target.value)}
            placeholder="Enter body"
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
            required
          />
        </div>
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white font-medium py-2 px-4 rounded-md"
        >
          Submit
        </button>
      </form>
    </>
  );
}
