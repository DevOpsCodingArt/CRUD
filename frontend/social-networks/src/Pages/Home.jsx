function Home() {
  // Get user name from localStorage (replace with your key as needed)
  const storedName =
    typeof window !== "undefined" ? localStorage.getItem("userName") : null;
  const user = {
    name: storedName || "User",
    username: "Bret",
    email: "Sincere@april.biz",
  };

  return (
    <div className="box min-h-[90%] flex justify-center items-center">
      <div className=" flex items-center mt-2 justify-center bg-gray-50">
        <div className="bg-white rounded-xl shadow-lg px-8 py-10 w-full max-w-lg text-center">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-2">
            Welcome back, <span className="text-blue-600">{user.name}</span>
          </h1>
          <div className="text-gray-500 mb-6 text-lg">@{user.username}</div>
          <div className="flex flex-col items-center gap-2 mb-8">
            <div className="flex items-center gap-2">
              <span className="font-medium text-gray-600">Email:</span>
              <span className="text-gray-800">{user.email}</span>
            </div>
          </div>
          <p className="text-gray-600 text-base">
            You can manage your profile, view your activity, and stay connected
            with your network.
          </p>
        </div>
      </div>
    </div>
  );
}

export default Home;
