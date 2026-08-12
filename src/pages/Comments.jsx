import { useEffect, useState } from "react";

function Comments() {
  const [comments, setComments] = useState([]);

  const getComments = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/comments"
      );

      const data = await response.json();

      setComments(data.slice(0, 20));
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    getComments();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Comments
          </h1>

          <p className="mt-2 text-gray-500">
            View comments fetched from the API
          </p>
        </div>

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">
            All Comments
          </h2>

          <span className="rounded-full bg-indigo-100 px-4 py-2 text-sm font-semibold text-indigo-600">
            {comments.length} Comments
          </span>
        </div>

        <div className="grid gap-5 md:grid-cols-2">

          {comments.map((comment) => (
            <div
              key={comment.id}
              className="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
            >

              <div className="mb-5 flex items-start justify-between gap-4">

                <div className="flex items-center gap-3">

                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-100 font-bold text-indigo-600">
                    {comment.name?.charAt(0).toUpperCase()}
                  </div>

                  <div>
                    <h3 className="font-bold capitalize text-gray-900">
                      {comment.name}
                    </h3>

                    <p className="text-sm text-indigo-600">
                      {comment.email}
                    </p>
                  </div>

                </div>

                <span className="rounded-full bg-gray-100 px-3 py-1 text-xs font-semibold text-gray-500">
                  #{comment.id}
                </span>

              </div>

              <div className="border-t border-gray-100 pt-4">

                <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-gray-400">
                  Comment
                </p>

                <p className="leading-6 text-gray-600">
                  {comment.body}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Comments;