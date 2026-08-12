import { useEffect, useState } from "react";

function Albums() {
  const [albums, setAlbums] = useState([]);

  const getAlbums = async () => {
    try {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/albums"
      );

      console.log("Response:", response);

      const data = await response.json();

      console.log("Data:", data);

      setAlbums(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getAlbums();
  }, []);

  return (
    <div>
      <h1>Albums Page</h1>

      {albums.map((album) => (
        <div
          key={album.id}
          style={{
            border: "1px solid gray",
            margin: "15px",
            padding: "15px",
            borderRadius: "8px",
          }}
        >
          <p>
            <strong>User ID:</strong> {album.userId}
          </p>

          <p>
            <strong>Album ID:</strong> {album.id}
          </p>

          <p>
            <strong>Title:</strong> {album.title}
          </p>
          
        </div>
      ))}
    </div>
  );
}

export default Albums;