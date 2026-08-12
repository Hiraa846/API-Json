import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";

function PostDetail() {
  const { id } = useParams();

  const [post, setPost] = useState({});
  const [comments, setComments] = useState([]);

  const getPost = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}`
      );

      const data = await response.json();

      setPost(data);
    } catch (error) {
      console.log(error);
    }
  };

  const getComments = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/posts/${id}/comments`
      );

      const data = await response.json();

      setComments(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getPost();
    getComments();
  }, [id]);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-5xl">

        <div className="mb-8 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-bold text-gray-900">
              Post Details
            </h1>

            <p className="mt-2 text-gray-500">
              View post information and comments
            </p>
          </div>

          <Link
            to="/posts"
            className="rounded-xl border border-gray-300 bg-white px-5 py-3 text-sm font-semibold text-gray-700 shadow-sm transition hover:bg-gray-100"
          >
            ← Back to Posts
          </Link>
        </div>

        <div className="mb-10 rounded-2xl bg-white p-8 shadow-md">

          <div className="mb-6 flex items-center justify-between">

            <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
              Post #{post.id}
            </span>

            <span className="rounded-full bg-gray-100 px-4 py-2 text-sm font-medium text-gray-600">
              User ID: {post.userId}
            </span>

          </div>

          <h2 className="mb-5 text-3xl font-bold capitalize text-gray-900">
            {post.title}
          </h2>

          <p className="text-base leading-7 text-gray-600">
            {post.body}
          </p>

        </div>

        <div className="mb-5 flex items-center justify-between">

          <div>
            <h2 className="text-2xl font-bold text-gray-900">
              Comments
            </h2>

            <p className="mt-1 text-sm text-gray-500">
              People discussing this post
            </p>
          </div>

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
            {comments.length} Comments
          </span>

        </div>

        <div className="space-y-4">

          {comments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-2xl bg-white p-6 shadow-sm transition hover:shadow-md"
            >

              <div className="mb-4 flex items-start justify-between gap-4">

                <div>
                  <h3 className="text-lg font-bold capitalize text-gray-900">
                    {comment.name}
                  </h3>

                  <p className="mt-1 text-sm text-indigo-600">
                    {comment.email}
                  </p>
                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-500">
                  #{comment.id}
                </span>

              </div>

              <p className="leading-6 text-gray-600">
                {comment.body}
              </p>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default PostDetail;