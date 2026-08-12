import { useEffect, useState } from "react";

function Photos() {
  const [photos, setPhotos] = useState([]);

  const getPhotos = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/photos"
      );

      const data = await response.json();

      setPhotos(data.slice(0, 20));
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    getPhotos();
  }, []);

  return (
    <div className="min-h-screen bg-gray-100 px-6 py-10">
      <div className="mx-auto max-w-7xl">

        <div className="mb-10">
          <h1 className="text-4xl font-bold text-gray-900">
            Photos
          </h1>

          <p className="mt-2 text-gray-500">
            Explore photos fetched from the API
          </p>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">

          {photos.map((photo) => (
            <div
              key={photo.id}
              className="overflow-hidden rounded-2xl bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl"
            >
              <img
                src={photo.thumbnailUrl}
                alt={photo.title}
                className="h-48 w-full object-cover"
              />

              <div className="p-5">

                <span className="rounded-full bg-indigo-100 px-3 py-1 text-xs font-semibold text-indigo-600">
                  Photo #{photo.id}
                </span>

                <h2 className="mt-4 line-clamp-2 text-base font-bold capitalize text-gray-900">
                  {photo.title}
                </h2>

                <p className="mt-3 text-sm text-gray-500">
                  Album ID: {photo.albumId}
                </p>

              </div>
            </div>
          ))}

        </div>

      </div>
    </div>
  );
}

export default Photos;