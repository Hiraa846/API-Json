function Home() {
  return (
    <div className="min-h-screen bg-gray-100">

      <section className="px-6 py-20">
        <div className="mx-auto max-w-7xl">

          <div className="rounded-3xl bg-indigo-600 px-8 py-16 text-center shadow-xl sm:px-12">

            <div className="mx-auto max-w-3xl">

              <span className="inline-block rounded-full bg-white/10 px-4 py-2 text-sm font-semibold text-indigo-100">
                React + Redux + REST API
              </span>

              <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-white sm:text-6xl">
                JSON Placeholder
                <span className="block text-indigo-200">
                  API Project
                </span>
              </h1>

              <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-indigo-100">
                Explore users, posts, photos, albums, todos,
                comments and products using modern React
                and API integration.
              </p>

            </div>

          </div>

        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">

          <div className="mb-8">
            <h2 className="text-3xl font-bold text-gray-900">
              Explore APIs
            </h2>

            <p className="mt-2 text-gray-500">
              Different API resources available in this project.
            </p>
          </div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">

            <div className="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-100 text-xl">
                
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Users
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Fetch, create, update and delete users.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-blue-100 text-xl">
                
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Posts
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Manage posts with GET, POST, PUT, PATCH and DELETE.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-purple-100 text-xl">
                
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Photos
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Browse photos and their information from the API.
              </p>
            </div>

            <div className="rounded-2xl bg-white p-6 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-green-100 text-xl">
                
              </div>

              <h3 className="text-xl font-bold text-gray-900">
                Todos
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Create and manage your todo tasks.
              </p>
            </div>

          </div>

        </div>
      </section>

      <section className="px-6 pb-20">
        <div className="mx-auto max-w-7xl">

          <div className="grid gap-6 md:grid-cols-3">

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">
                Redux Toolkit
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Application state is managed using Redux Toolkit
                and slices.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">
                JWT Authentication
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Login authentication with JWT token and profile
                information.
              </p>
            </div>

            <div className="rounded-2xl border border-gray-200 bg-white p-6">
              <h3 className="text-lg font-bold text-gray-900">
                Tailwind CSS
              </h3>

              <p className="mt-2 text-sm leading-6 text-gray-500">
                Modern responsive interface built completely
                with Tailwind CSS.
              </p>
            </div>

          </div>

        </div>
      </section>

    </div>
  );
}

export default Home;