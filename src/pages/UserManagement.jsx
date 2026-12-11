import { useEffect, useState } from "react";
import getAllUsers from "../api/userApi/getAllUsers";
import Loading from "../components/utli/Loading";
import Pagination from "../components/utli/Pagination";
import { Eye, UserCheck } from "lucide-react";
import { useNavigate } from "react-router-dom";

export default function UserManagement() {
  const navigate = useNavigate();
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [pagination, setPagination] = useState(null);
  const [selectedTab, setSelectedTab] = useState("All Users");

  const fetchUsers = async () => {
    setLoading(true);
    try {
      const response = await getAllUsers({
        page: currentPage,
        limit: itemsPerPage,
      });
      if (response?.success) {
        setUsers(response.data.user || []);
        setPagination(response.pagination || null);
      }
    } catch (error) {
      const status = error?.response?.status;
      if (status === 401) {
        navigate("/login", { replace: true });
        return;
      }
      if (status === 403) {
        navigate("/unauthorized", { replace: true });
        return;
      }
      console.error("Error fetching users:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [currentPage, itemsPerPage]);

  const tabs = [
    "All Users",
    // "Verified Users",
    // "Unverified Users",
    // "Banned Users",
  ];

  const filteredUsers = users.filter((user) => {
    switch (selectedTab) {
      case "Verified Users":
        return user.isVerified === true && user.isBanned === false;
      case "Unverified Users":
        return user.isVerified === false && user.isBanned === false;
      case "Banned Users":
        return user.isBanned === true;
      default:
        return true;
    }
  });

  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentUsers = filteredUsers;

  const formatDate = (dateString) => {
    if (!dateString) return "Never";
    return new Date(dateString).toLocaleDateString();
  };

  // const getStatusBadge = (user) => {
  //   if (user.isBanned) {
  //     return (
  //       <span className="px-2 py-1 text-xs font-medium bg-red-100 text-red-800 rounded-full">
  //         Banned
  //       </span>
  //     );
  //   }
  //   if (user.isVerified) {
  //     return (
  //       <span className="px-2 py-1 text-xs font-medium bg-green-100 text-green-800 rounded-full">
  //         Verified
  //       </span>
  //     );
  //   }
  //   return (
  //     <span className="px-2 py-1 text-xs font-medium bg-yellow-100 text-yellow-800 rounded-full">
  //       Unverified
  //     </span>
  //   );
  // };

  const getRoleBadge = (role) => {
    const roleColors = {
      admin: "bg-purple-100 text-purple-800",
      user: "bg-blue-100 text-blue-800",
      staff: "bg-green-100 text-green-800",
    };

    return (
      <span
        className={`px-2 py-1 text-xs font-medium rounded-full ${roleColors[role] || "bg-gray-100 text-gray-800"
          }`}
      >
        {role?.charAt(0).toUpperCase() + role?.slice(1)}
      </span>
    );
  };

  if (loading) {
    return <Loading />;
  }

  return (
    <div className="overflow-y-auto w-full px-4 custom-scrollbar">
      <div className="">
        {/* Header */}
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div>
            <h1 className="header ml-8 lg:ml-0">User Management</h1>
          </div>
        </div>

        {/* Tabs */}
        <div className="pt-6 flex gap-2 mb-6 border-b border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab}
              onClick={() => {
                setSelectedTab(tab);
                setCurrentPage(1);
              }}
              className={`px-4 py-2 text-sm font-medium rounded-t-lg transition-colors duration-300 ${selectedTab === tab
                ? "text-primary border-b-2 border-primary"
                : "text-gray-600 hover:text-gray-800"
                }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white rounded-lg shadow overflow-y-auto w-[calc(100vw-70px)] lg:w-auto h-[calc(100vh-220px)]">
          <table className="w-full table-auto">
            <thead
              className="bg-gray-50 border-b border-gray-200"
              style={{ position: "sticky", top: 0 }}
            >
              <tr>
                <th className="px-4 py-4 text-left text-xs font-black uppercase tracking-wider">
                  No
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                  User Name
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                  Phone Number
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                  Role
                </th>
                {/* <th className="px-4 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                  Status
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                  Last Active
                </th> */}
                <th className="px-4 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                  Joined Date
                </th>
                <th className="px-4 py-4 text-left text-xs font-medium text-black uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {currentUsers.length > 0 ? (
                currentUsers.map((user, index) => (
                  <tr key={user._id} className="hover:bg-gray-50">
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      <span className="ms-1">{startIndex + index + 1}</span>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      <div className="flex items-center">
                        <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center mr-3">
                          <UserCheck className="w-4 h-4 text-gray-600" />
                        </div>
                        <div>
                          <div className="font-medium text-gray-900">
                            {user.userName}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {user.phoneNumber}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {getRoleBadge(user.role)}
                    </td>
                    {/* <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {getStatusBadge(user)}
                    </td> */}
                    {/* <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(user.lastActiveAt)}
                    </td> */}
                    <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                      {formatDate(user.createdAt)}
                    </td>
                    <td className="px-4 py-4 whitespace-nowrap text-sm font-medium">
                      <div className="flex space-x-2">
                        <button
                          onClick={() => navigate(`/user/${user._id}`)}
                          className="flex items-center px-3 py-1 text-xs border border-primary text-primary rounded-lg hover:bg-primary hover:text-white transition-colors"
                          title="View Details"
                        >
                          <Eye className="w-3 h-3 mr-1" />
                          View
                        </button>

                        {/* {user.isBanned ? (
                          <button
                            className="flex items-center px-3 py-1 text-xs border border-green-500 text-green-500 rounded-lg hover:bg-green-500 hover:text-white transition-colors"
                            title="Unban User"
                          >
                            <Shield className="w-3 h-3 mr-1" />
                            Unban
                          </button>
                        ) : (
                          <button
                            className="flex items-center px-3 py-1 text-xs border border-red-500 text-red-500 rounded-lg hover:bg-red-500 hover:text-white transition-colors"
                            title="Ban User"
                          >
                            <ShieldOff className="w-3 h-3 mr-1" />
                            Ban
                          </button>
                        )} */}
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan={8}
                    className="px-4 py-8 text-center text-gray-500"
                  >
                    No users found
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Pagination */}
        <Pagination
          page={pagination?.page || currentPage}
          limit={pagination?.limit || itemsPerPage}
          totalCount={pagination?.totalCount ?? filteredUsers.length}
          totalPages={pagination?.totalPages || 0}
          onPageChange={(newPage) => setCurrentPage(newPage)}
          onLimitChange={(newLimit) => {
            setItemsPerPage(newLimit);
            setCurrentPage(1);
          }}
          itemLabel="Users"
        />
      </div>
    </div>
  );
}
