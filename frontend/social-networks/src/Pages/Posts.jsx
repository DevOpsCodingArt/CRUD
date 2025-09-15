import React, { useEffect, useState } from "react";
import { fetchPosts } from "../libs/apis";
import Loading from "../Components/Loding";
import { Link } from "react-router-dom";

function Posts() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [search, setSearch] = useState("");
  const [sort, setSort] = useState("az");

  useEffect(() => {
    fetchPosts()
      .then((data) => {
        setPosts(data.posts);
        setLoading(false);
      })
      .catch(() => {
        setError("Failed to load posts.");
        setLoading(false);
      });
  }, []);

  // Filter and sort posts
  let filteredPosts = posts;
  if (search) {
    filteredPosts = filteredPosts.filter((post) =>
      post.title.toLowerCase().includes(search.toLowerCase())
    );
  }
  filteredPosts = [...filteredPosts].sort();

  if (sort === "za") {
    filteredPosts.reverse();
  }
  return (
    <div className="min-h-screen bg-gray-50 px-4 py-10">
      <div className="max-w-6xl mx-auto">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8 gap-4">
          <div>
            <h1 className="text-4xl font-extrabold text-gray-900 mb-2">
              Community Posts
            </h1>
            <p className="text-gray-500 text-lg">
              Discover and engage with posts from our vibrant community.
            </p>
          </div>
          <Link
            to="/create-post"
            className="bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg px-6 py-2 flex items-center gap-2 shadow"
          >
            Create Post
          </Link>
        </div>
        <div className="flex flex-col md:flex-row gap-4 mb-6">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search posts by title..."
              className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
          <div>
            <select
              className="rounded-lg border border-gray-200 bg-gray-100 px-4 py-2 text-base"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              <option value="az">Sort by: A-Z</option>
              <option value="za">Sort by: Z-A</option>
            </select>
          </div>
        </div>
        {loading ? (
          <div className="flex justify-center items-center py-20">
            <Loading />
          </div>
        ) : error ? (
          <div className="text-center py-20 text-lg text-red-500">{error}</div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredPosts.map((post) => (
              <div
                key={post.id}
                className="bg-white rounded-xl shadow p-6 flex flex-col justify-between min-h-[220px]"
              >
                <div>
                  <h2 className="font-bold text-lg text-gray-900 mb-2 line-clamp-2">
                    {post.title}
                  </h2>
                  <p className="text-gray-600 mb-4 line-clamp-3">{post.body}</p>
                </div>
                <div className="flex items-center justify-between mt-auto pt-2">
                  <div className="flex items-center gap-2 text-gray-500 text-sm">
                    <span className="material-icons text-base">person</span>
                    {post.username}
                  </div>
                  <Link
                    to={`/posts/${post.id}`}
                    className="text-blue-600 font-medium hover:underline flex items-center gap-1"
                  >
                    Read More
                    <span className="material-icons text-xs">
                      arrow_forward
                    </span>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default Posts;
