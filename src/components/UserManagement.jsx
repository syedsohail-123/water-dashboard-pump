import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
import { getAllUsersForOrg } from "../api/operations/orgApis";
import { setOrgId, setOrgUsers } from "../slice/orgSlice";
import CreateUserModal from "./user/CreateUserModel";
import { Trash2, Edit } from "lucide-react"; // icons

const UserManagement = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);
  const { orgUsers } = useSelector((state) => state.org);

  const [userModel, setUserModel] = useState(false);
  const [modalMode, setModalMode] = useState("add"); // "add" | "remove" | "update"
  const [selectedUser, setSelectedUser] = useState(null);

  const location = useLocation();
  const org_id = location.pathname.split("/")[2];

  useEffect(() => {
    const fetchUsersOfOrg = async () => {
      const result = await getAllUsersForOrg(org_id, token);
      if (result) {
        dispatch(setOrgUsers(result));
      }
    };
    if (org_id) {
      dispatch(setOrgId(org_id))
      fetchUsersOfOrg();
    } else {
      toast.error("Org Id not Found!");
      navigate("/");
    }
  }, [org_id, dispatch, navigate, token]);

  return (
    <>
      <div className="p-6 w-full">
        {/* Title + Button */}
        <div className="flex items-center gap-4 mb-6 border-b pb-3">
          <h1 className="text-2xl font-bold">User Management</h1>
          <button
            onClick={() => {
              setModalMode("add");
              setSelectedUser(null);
              setUserModel(true);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
          >
            + Add User
          </button>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-left">
                  Email
                </th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-left">
                  Role
                </th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-left">
                  Status
                </th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-right">
                  Options
                </th>
              </tr>
            </thead>
            <tbody>
              {orgUsers && orgUsers.length > 0 ? (
                orgUsers.map((user, index) => (
                  <tr
                    key={index}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    {/* Email */}
                    <td className="px-6 py-3 text-left">{user.email}</td>

                    {/* Role */}
                    <td className="px-6 py-3 text-left capitalize">
                      {user.role}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-3 text-left">
                      <span
                        className={`px-3 py-1 text-xs rounded-full ${
                          user.status?.toLowerCase() === "active"
                            ? "bg-green-100 text-green-600"
                            : user.status?.toLowerCase() === "pending"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {user.status || "unknown"}
                      </span>
                    </td>

                    {/* Options */}
                    <td className="px-6 py-3 text-right flex justify-end gap-3">
                      {/* Edit */}
                      <button
                        onClick={() => {
                          setModalMode("update");
                          setSelectedUser(user);
                          setUserModel(true);
                        }}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-full"
                        title="Edit user"
                      >
                        <Edit size={18} />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => {
                          setModalMode("remove");
                          setSelectedUser(user);
                          setUserModel(true);
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                        title="Remove user"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td
                    colSpan="4"
                    className="text-center text-gray-500 py-6"
                  >
                    No users found for this org.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal (Add / Remove / Update) */}
      {userModel && (
        <CreateUserModal
          setUserModel={setUserModel}
          mode={modalMode}
          user={selectedUser}
        />
      )}
    </>
  );
};

export default UserManagement;
