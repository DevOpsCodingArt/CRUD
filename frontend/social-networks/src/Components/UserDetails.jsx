import React from "react";

const UserDetails = ({ user, onClose }) => {
  if (!user) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 backdrop-blur-sm">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md p-8 relative animate-fadeIn">
        <button
          className="absolute top-5 right-5 text-gray-500 hover:text-gray-800 transition-colors text-2xl"
          onClick={onClose}
          aria-label="Close"
        >
          &times;
        </button>
        <h2 className="text-2xl font-bold mb-6 text-gray-900">User Details</h2>
        <div className="flex items-center gap-5 mb-6">
          <img
            src={user.image}
            alt={`${user.firstName} ${user.lastName}`}
            className="w-20 h-20 rounded-full object-cover border-2 border-gray-200 shadow"
          />
          <div>
            <div className="font-semibold text-xl text-gray-800">
              {user.firstName} {user.lastName}
            </div>
            <div className="text-gray-500 text-base">@{user.username}</div>
          </div>
        </div>
        <div className="space-y-3 mb-6">
          <div className="flex text-base">
            <span className="w-28 font-medium text-gray-500">Email</span>
            <span className="text-gray-700">{user.email}</span>
          </div>
          <div className="flex text-base">
            <span className="w-28 font-medium text-gray-500">Phone</span>
            <span className="text-gray-700">{user.phone || "-"}</span>
          </div>
          <div className="flex text-base">
            <span className="w-28 font-medium text-gray-500">Age</span>
            <span className="text-gray-700">{user.age}</span>
          </div>
          <div className="flex text-base">
            <span className="w-28 font-medium text-gray-500">Gender</span>
            <span className="text-gray-700">{user.gender}</span>
          </div>
          <div className="flex text-base">
            <span className="w-28 font-medium text-gray-500">Blood Group</span>
            <span className="text-gray-700">{user.bloodGroup}</span>
          </div>
          <div className="flex text-base">
            <span className="w-28 font-medium text-gray-500">University</span>
            <span className="text-gray-700">{user.university}</span>
          </div>
          <div className="flex text-base">
            <span className="w-28 font-medium text-gray-500">Role</span>
            <span className="text-gray-700">{user.role}</span>
          </div>
        </div>
        <hr className="my-6 border-gray-200" />
        <div className="space-y-3 mb-8">
          <div className="flex text-base">
            <span className="w-28 font-medium text-gray-500">Address</span>
            <span className="text-gray-700">
              {user.address
                ? `${user.address.address}, ${user.address.city}, ${user.address.state}, ${user.address.country}`
                : "-"}
            </span>
          </div>
          <div className="flex text-base">
            <span className="w-28 font-medium text-gray-500">Company</span>
            <span className="text-gray-700">{user.company?.name || "-"}</span>
          </div>
        </div>
        <div className="flex gap-3 justify-end bg-gray-50 rounded-b-2xl p-5 -mx-8 -mb-8">
          <button
            className="bg-blue-600 hover:bg-blue-700 text-white px-5 py-2 rounded-lg font-medium transition-colors"
            onClick={onClose}
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};

export default UserDetails;
