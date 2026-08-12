import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

function UserDetails() {
  const { id } = useParams();

  const [user, setUser] = useState(null);

  const getUser = async () => {
    try {
      const response = await fetch(
        `https://jsonplaceholder.typicode.com/users/${id}`
      );

      const data = await response.json();

      console.log("User Detail:", data);

      setUser(data);
    } catch (error) {
      console.log(error);
    }
  };

  useEffect(() => {
    getUser();
  }, []);

  if (!user) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>User Details</h1>

      <p><strong>ID:</strong> {user.id}</p>

      <p><strong>Name:</strong> {user.name}</p>

      <p><strong>Username:</strong> {user.username}</p>

      <p><strong>Email:</strong> {user.email}</p>

      <p><strong>Phone:</strong> {user.phone}</p>

      <p><strong>Website:</strong> {user.website}</p>

      <p><strong>Company:</strong> {user.company.name}</p>

      <p><strong>City:</strong> {user.address.city}</p>

      <p><strong>Street:</strong> {user.address.street}</p>

      <p><strong>Zipcode:</strong> {user.address.zipcode}</p>

      <Link to="/users">
        <button>Back</button>
      </Link>
    </div>
  );
}

export default UserDetails;