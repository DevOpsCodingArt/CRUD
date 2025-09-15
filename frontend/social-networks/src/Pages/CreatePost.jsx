import React, { useState } from "react";

function CreatePost() {
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};
    if (!title.trim()) newErrors.title = "Title is required.";
    if (body.trim().length < 10)
      newErrors.body = "Body must be at least 10 characters long.";
    setErrors(newErrors);
    if (Object.keys(newErrors).length) return;
    // Submit logic here
    // TODO: Implement post submission logic (e.g., send data to backend API)
  };

  return (
    <div className="min-h-screen mt-2 bg-gray-50 flex items-center justify-center">
      <form
        className="bg-white rounded-xl shadow-lg max-w-lg w-full p-8"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold mb-1 text-gray-900">
          Create a New Post
        </h2>
        <p className="text-gray-500 mb-6">
          Share your thoughts with the community.
        </p>
        <div className="mb-6">
          <label className="block font-semibold mb-2" htmlFor="title">
            Title
          </label>
          <input
            id="title"
            type="text"
            className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
            placeholder="e.g., My Awesome Day"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
          />
          {errors.title && (
            <div className="text-red-500 text-sm mt-1">{errors.title}</div>
          )}
        </div>
        <div className="mb-6">
          <label className="block font-semibold mb-2" htmlFor="body">
            Body
          </label>
          <textarea
            id="body"
            className="w-full rounded-lg border border-gray-200 bg-gray-100 px-4 py-2 text-base focus:outline-none focus:ring-2 focus:ring-blue-200"
            rows={5}
            placeholder="What's on your mind?"
            value={body}
            onChange={(e) => setBody(e.target.value)}
          />
          {errors.body && (
            <div className="text-red-500 text-sm mt-1">{errors.body}</div>
          )}
        </div>
        <div className="flex justify-end">
          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg font-semibold shadow"
          >
            Create Post
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreatePost;
