import { useEffect, useState } from "react";
import { fetchUsers } from "../libs/apis";
import Loading from "../Components/Loding";
import UserDetails from "../Components/UserDetails";

function Users() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showDetails, setShowDetails] = useState(false);

  useEffect(() => {
    fetchUsers()
      .then((data) => {
        setUsers(data.users);
        setLoading(false);
      })
      .catch((error) => {
        setError("Failed to fetch users");
        setLoading(false);
      });
  }, []);

  const handleViewDetails = (user) => {
    setSelectedUser(user);
    setShowDetails(true);
  };

  const handleCloseDetails = () => {
    setShowDetails(false);
    setSelectedUser(null);
  };

  return (
    <div className="p-8  relative">
      <h2 className="text-3xl font-bold mb-2">Users</h2>
      <p className="text-gray-500 mb-6">
        A comprehensive list of all registered users.
      </p>
      <div className="bg-white rounded-xl shadow-md p-8">
        <table className="w-full border-collapse">
          <thead>
            <tr className="bg-gray-50">
              <th className="text-left px-3 py-3 text-gray-500 font-semibold">
                ID
              </th>
              <th className="text-left px-3 py-3 text-gray-500 font-semibold">
                Name
              </th>
              <th className="text-left px-3 py-3 text-gray-500 font-semibold">
                Email
              </th>
              <th className="text-left px-3 py-3 text-gray-500 font-semibold">
                Details
              </th>
            </tr>
          </thead>
          <tbody>
            {loading ? (
              <tr>
                <td colSpan={4} className="text-center py-6">
                  <Loading />
                </td>
              </tr>
            ) : error ? (
              <tr>
                <td colSpan={4} className="text-center py-6 text-red-500">
                  {error}
                </td>
              </tr>
            ) : users.length === 0 ? (
              <tr>
                <td colSpan={4} className="text-center py-6">
                  No users found.
                </td>
              </tr>
            ) : (
              users.map((user) => (
                <tr key={user.id} className="border-b border-gray-100">
                  <td className="px-3 py-3">{user.id}</td>
                  <td className="px-3 py-3">
                    {user.firstName} {user.lastName}
                  </td>
                  <td className="px-3 py-3">{user.email}</td>
                  <td className="px-3 py-3">
                    <button
                      className="text-blue-500 hover:underline"
                      onClick={() => handleViewDetails(user)}
                    >
                      View Details
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
      {showDetails && (
        <UserDetails user={selectedUser} onClose={handleCloseDetails} />
      )}
    </div>
  );
}
export default Users;
