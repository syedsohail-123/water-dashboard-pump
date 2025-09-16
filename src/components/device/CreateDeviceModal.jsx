import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";

import { deviceType } from "../../utils/constants";
import { deviceCreate } from "../../api/operations/deviceApis";
import { setDevices } from "../../slice/deviceSlice";
// import { createDevice, updateDevice, removeDevice } from "../../api/operations/deviceApis";

const CreateDeviceModal = ({ setModalMode, device = null, mode = "create" }) => {
  const [selectedType, setSelectedType] = useState("");
  const dispatch = useDispatch();
  const { org_id } = useSelector((state) => state.org);
  const { token } = useSelector((state) => state.auth);

  useEffect(() => {
    if (device && mode !== "create") {
      setSelectedType(device.type || "");
    } else {
      setSelectedType("");
    }
  }, [device, mode]);

  const handleAction = async () => {
    if (!selectedType && mode === "create") return toast.error("Device type required");

    let result;
    if (mode === "create") {
      // result = await createDevice({ type: selectedType, org_id });
      const device_type = selectedType;
      result = await deviceCreate(org_id,device_type,token)
      if (result) {
       
         toast.success("Device created successfully!");
      }
    }
    // if (mode === "update") {
    //   // result = await updateDevice({ type: selectedType, org_id });
    //   if (result) toast.success("Device updated successfully!");
    // }
    // if (mode === "remove") {
    //   // result = await removeDevice({ type: selectedType, org_id });
    //   if (result) toast.success("Device removed successfully!");
    // }

    if(result){
         dispatch(setDevices(result))
    }
    setModalMode(null);
  };

  return (
    <div className="!mt-0 z-[100] h-screen w-screen overflow-auto grid place-items-center fixed inset-0 backdrop-blur-sm bg-black bg-opacity-40">
      <div className="my-5 sm:my-10 w-11/12 sm:max-w-[500px] rounded-2xl border border-slate-200 bg-white shadow-lg p-6 relative">
        <button
          onClick={() => setModalMode(null)}
          className="absolute top-3 right-3 text-gray-500 hover:text-gray-800"
        >
          ✕
        </button>

        <h2 className="text-xl font-semibold mb-4">
          {mode === "create" && "Create New Device"}
          {mode === "update" && "Update Device"}
          {mode === "remove" && "Remove Device"}
        </h2>

        {(mode === "create" || mode === "update") && (
          <>
            <label className="block mb-2 text-sm font-medium">Device Type</label>
            <select
              value={selectedType}
              onChange={(e) => setSelectedType(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-4"
              disabled={mode === "update"}
            >
              <option value="" disabled>
                Choose device type
              </option>
              {deviceType.map((type, index) => (
                <option key={index} value={type}>
                  {type}
                </option>
              ))}
            </select>
          </>
        )}

        {mode === "remove" && (
          <>
            <label className="block mb-2 text-sm font-medium">Device Type</label>
            <input
              type="text"
              value={selectedType}
              disabled
              className="w-full border rounded-lg px-3 py-2 mb-4 bg-gray-100"
            />
          </>
        )}

        <button
          onClick={handleAction}
          className={`w-full py-2 rounded-lg text-white ${
            mode === "create"
              ? "bg-blue-600 hover:bg-blue-700"
              : mode === "update"
              ? "bg-green-600 hover:bg-green-700"
              : "bg-red-600 hover:bg-red-700"
          }`}
        >
          {mode === "create" && "Create Device"}
          {mode === "update" && "Update Device"}
          {mode === "remove" && "Remove Device"}
        </button>
      </div>
    </div>
  );
};

export default CreateDeviceModal;
