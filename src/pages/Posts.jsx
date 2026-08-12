import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

function Posts() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [posts, setPosts] = useState([]);
  const [editId, setEditId] = useState(null);

  const getPosts = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts"
      );

      const data = await response.json();

      setPosts(data);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const getSinglePost = async (id) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );

      const data = await response.json();

      console.log("Single Post:", data);
    } catch (error) {
      console.log(error);
    }
  };

  const createPost = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/posts",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title,
            body,
            userId: 1,
          }),
        }
      );

      const data = await response.json();

      console.log("Created:", data);

      setPosts((prevPosts) => [data, ...prevPosts]);

      setTitle("");
      setBody("");
    } catch (error) {
      console.log(error);
    }
  };

  const handleEdit = (post) => {
    setTitle(post.title);
    setBody(post.body);
    setEditId(post.id);
  };

  const updatePost = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${editId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            id: editId,
            title,
            body,
            userId: 1,
          }),
        }
      );

      const data = await response.json();

      console.log("Updated:", data);

      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === editId ? data : post
        )
      );

      setTitle("");
      setBody("");
      setEditId(null);
    } catch (error) {
      console.log(error);
    }
  };

  const patchPost = async (id) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            title: "Only Title Updated",
          }),
        }
      );

      const data = await response.json();

      console.log("Patched:", data);

      setPosts((prevPosts) =>
        prevPosts.map((post) =>
          post.id === id
            ? { ...post, ...data }
            : post
        )
      );
    } catch (error) {
      console.log(error);
    }
  };

  const deletePost = async (id) => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`,
        {
          method: "DELETE",
        }
      );

      console.log("Delete Response:", response);

      setPosts((prevPosts) =>
        prevPosts.filter((post) => post.id !== id)
      );
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getPosts();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Posts
          </h1>

          <p className="mt-2 text-gray-500">
            Create, update and manage your posts
          </p>
        </div>

        <div className="mb-10 rounded-2xl bg-white p-6 shadow-md">

          <div className="mb-6">
            <h2 className="text-2xl font-bold text-gray-900">
              {editId ? "Update Post" : "Create New Post"}
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              {editId
                ? "Update the selected post"
                : "Add a new post"}
            </p>
          </div>

          <div className="grid gap-4">

            <input
              type="text"
              placeholder="Enter Post Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

            <textarea
              placeholder="Write your post..."
              value={body}
              onChange={(e) => setBody(e.target.value)}
              rows="5"
              className="resize-none rounded-xl border border-gray-300 px-4 py-3 outline-none transition focus:border-indigo-500 focus:ring-2 focus:ring-indigo-100"
            />

          </div>

          <div className="mt-5 flex gap-3">

            <button
              onClick={editId ? updatePost : createPost}
              className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white transition hover:bg-indigo-700"
            >
              {editId ? "Update Post" : "Create Post"}
            </button>

            {editId && (
              <button
                onClick={() => {
                  setTitle("");
                  setBody("");
                  setEditId(null);
                }}
                className="rounded-xl border border-gray-300 px-6 py-3 font-semibold text-gray-600 transition hover:bg-gray-100"
              >
                Cancel
              </button>
            )}

          </div>
        </div>

        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            All Posts
          </h2>

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-700">
            {posts.length} Posts
          </span>
        </div>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">

          {posts.map((post) => (
            <div
              key={post.id}
              className="flex flex-col rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >

              <div className="mb-4 flex items-center justify-between">

                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-600">
                  Post #{post.id}
                </span>

                <span className="text-xs text-gray-400">
                  User {post.userId}
                </span>

              </div>

              <h3 className="mb-3 text-xl font-bold capitalize text-gray-900">
                {post.title}
              </h3>

              <p className="mb-6 line-clamp-4 flex-1 text-sm leading-6 text-gray-600">
                {post.body}
              </p>

              <div className="grid grid-cols-2 gap-2">

                <button
                  onClick={() => getSinglePost(post.id)}
                  className="rounded-lg border border-gray-300 px-3 py-2 text-sm font-medium text-gray-700 transition hover:bg-gray-100"
                >
                  Single
                </button>

                <button
                  onClick={() => handleEdit(post)}
                  className="rounded-lg bg-amber-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-amber-600"
                >
                  Edit
                </button>

                <button
                  onClick={() => patchPost(post.id)}
                  className="rounded-lg bg-purple-600 px-3 py-2 text-sm font-medium text-white transition hover:bg-purple-700"
                >
                  Patch
                </button>

                <button
                  onClick={() => deletePost(post.id)}
                  className="rounded-lg bg-red-500 px-3 py-2 text-sm font-medium text-white transition hover:bg-red-600"
                >
                  Delete
                </button>

              </div>

              <Link
                to={`/posts/${post.id}`}
                className="mt-2 rounded-lg bg-indigo-600 px-3 py-2 text-center text-sm font-semibold text-white transition hover:bg-indigo-700"
              >
                View Details
              </Link>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Posts;