const JSONPLACEHOLDER_URL = "https://jsonplaceholder.typicode.com";
const DUMMYJSON_URL = "https://dummyjson.com";

const ENDPOINTS = {
  users: `${JSONPLACEHOLDER_URL}/users`,
  userById: (id) => `${JSONPLACEHOLDER_URL}/users/${id}`,

  posts: `${JSONPLACEHOLDER_URL}/posts`,
  postById: (id) => `${JSONPLACEHOLDER_URL}/posts/${id}`,

  comments: `${JSONPLACEHOLDER_URL}/comments`,

  albums: `${JSONPLACEHOLDER_URL}/albums`,
  albumById: (id) => `${JSONPLACEHOLDER_URL}/albums/${id}`,

  photos: `${JSONPLACEHOLDER_URL}/photos`,
  photoById: (id) => `${JSONPLACEHOLDER_URL}/photos/${id}`,

  todos: `${JSONPLACEHOLDER_URL}/todos`,
  todoById: (id) => `${JSONPLACEHOLDER_URL}/todos/${id}`,

  login: `${DUMMYJSON_URL}/auth/login`,
  profile: `${DUMMYJSON_URL}/auth/me`,

  products: `${DUMMYJSON_URL}/products`,
  productById: (id) => `${DUMMYJSON_URL}/products/${id}`,
};

export default ENDPOINTS;