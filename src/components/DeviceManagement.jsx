import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { useLocation, useNavigate } from "react-router-dom";
// import { getAllDevicesForOrg } from "../api/operations/deviceApis";

import { Edit, Trash2, QrCode } from "lucide-react";
import CreateDeviceModal from "./device/CreateDeviceModal";
import QrRegisterModal from "./device/QrRegisterModal";
import { getOrgAllDevice } from "../api/operations/deviceApis";
import { setDevices } from "../slice/deviceSlice";
import { setOrgId } from "../slice/orgSlice";
import BlockModel from "./device/BlockModel";

const DeviceManagement = () => {
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { token } = useSelector((state) => state.auth);

  const { devices } = useSelector((state) => state.device);
  const [modalMode, setModalMode] = useState(null); // "create" | "qr" | "update" | "remove"
  const [selectedDevice, setSelectedDevice] = useState(null);

  const location = useLocation();
  const org_id = location.pathname.split("/")[2];

  useEffect(() => {
    const fetchDevices = async () => {
      // const result = await getAllDevicesForOrg(org_id, token);
      const result = await getOrgAllDevice(org_id, token);
      console.log("FETCJ REJ: ", result);
      if (result) {
        dispatch(setDevices(result));
      }
      // if (result?.devices) {
      //   setDevices(result.devices);
      // } else {
      // toast.error("Failed to fetch devices");
      // }
    };

    if (org_id) {
      console.log("ORg: ", org_id);
      dispatch(setOrgId(org_id));
      fetchDevices();
    } else {
      toast.error("Org Id not Found!");
      navigate("/");
    }
  }, [org_id, dispatch, navigate, token]);

  return (
    <>
      <div className="p-6 w-full">
        {/* Title + Buttons */}
        <div className="flex items-center gap-4 mb-6 border-b pb-3">
          <h1 className="text-2xl font-bold">Device Management</h1>

          {/* Create Device */}
          <button
            onClick={() => {
              setModalMode("create");
              setSelectedDevice(null);
            }}
            className="bg-blue-600 text-white px-4 py-2 rounded-lg shadow hover:bg-blue-700"
          >
            + Create Device
          </button>

          <div className="flex gap-3">
            {/* QR Register */}
            <button
              onClick={() => {
                setModalMode("qr");
                setSelectedDevice(null);
              }}
              className="bg-green-600 text-white px-4 py-2 rounded-lg shadow hover:bg-green-700 flex items-center gap-2"
            >
              <QrCode size={18} /> QR Register
            </button>

            {/* Add Block */}
            <button
              className="bg-red-600 text-white px-4 py-2 rounded-lg shadow hover:bg-red-700 flex items-center gap-2"
              onClick={() => {
                setModalMode("block");
                setSelectedDevice(null);
              }}
            >
              + Create Block
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="overflow-x-auto bg-white shadow rounded-lg">
          <table className="min-w-full border border-gray-200 rounded-lg overflow-hidden">
            <thead className="bg-gray-100">
              <tr>
                <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-left">
                  Device Id or Device name
                </th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-left">
                  Device Type
                </th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-left">
                 
                  Created By
                </th>
                <th className="px-6 py-3 text-sm font-semibold text-gray-700 text-left">
                   Block Id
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
              {devices && devices.length > 0 ? (
                devices.map((device, index) => (
                  <tr
                    key={index}
                    className="border-t hover:bg-gray-50 transition"
                  >
                    {/* Device ID */}
                    <td className="px-6 py-3 text-left">
                      {device?.device_name || device.device_id}
                    </td>
                    {/* Device Type */}
                    <td className="px-6 py-3 text-left">
                      {device?.device_type}
                    </td>

                    {/* Created By */}
                    <td className="px-6 py-3 text-left">{device.created_by}</td>

                    {/* Created At || -> Block ID */}
                    <td className="px-6 py-3 text-left">
                      {device?.block_id}
                      {/* {new Date(device.created_at).toLocaleString()} */}
                    </td>

                    {/* Status */}
                    <td className="px-6 py-3 text-left">
                      <span
                        className={`px-3 py-1 text-xs rounded-full ${
                          device.status?.toLowerCase() === "active"
                            ? "bg-green-100 text-green-600"
                            : device.status?.toLowerCase() === "pending"
                            ? "bg-yellow-100 text-yellow-600"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {device.status || "unknown"}
                      </span>
                    </td>

                    {/* Options */}
                    <td className="px-6 py-3 text-right flex justify-end gap-3">
                      {/* Edit */}
                      <button
                        onClick={() => {
                          setModalMode("update");
                          setSelectedDevice(device);
                        }}
                        className="p-2 text-blue-500 hover:bg-blue-50 rounded-full"
                        title="Edit device"
                      >
                        <Edit size={18} />
                      </button>

                      {/* Delete */}
                      <button
                        onClick={() => {
                          setModalMode("remove");
                          setSelectedDevice(device);
                        }}
                        className="p-2 text-red-500 hover:bg-red-50 rounded-full"
                        title="Remove device"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="5" className="text-center text-gray-500 py-6">
                    No devices found for this org.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modals */}
      {modalMode === "create" && (
        <CreateDeviceModal
          setModalMode={setModalMode}
          device={selectedDevice}
        />
      )}

      {/* {modalMode === "qr" && (
        <QrRegisterModal setModalMode={setModalMode} />
      )} */}

      {["qr", "update", "remove"].includes(modalMode) && (
        <QrRegisterModal
          setModalMode={setModalMode}
          modalMode={modalMode}
          device={selectedDevice}
          deviceType={selectedDevice?.device_type}
        />
      )}
      {modalMode === "block" && <BlockModel setModalMode={setModalMode} />}
    </>
  );
};

export default DeviceManagement;
