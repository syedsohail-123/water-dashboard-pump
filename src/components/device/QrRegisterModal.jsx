import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { setDevices } from "../../slice/deviceSlice";
import {
  deviceDelete,
  deviceRegister,
  deviceUpdate,
  getDeviceParents,
} from "../../api/operations/deviceApis";
import { getBlocksOfOrgId } from "../../api/operations/blockApis";

const QrRegisterModal = ({ setModalMode, modalMode, device }) => {
  const [blocks, setBlocks] = useState([]);
  const [parents, setParents] = useState([]);
  const [step, setStep] = useState(1);

  const [deviceName, setDeviceName] = useState(device?.device_name || "");
  const [selectedBlockId, setSelectedBlockId] = useState(
    device?.block_id || ""
  );
  const [tokenId, setTokenId] = useState(device?.token_id || "");
  const [parentId, setParentId] = useState(device?.parent_id || "");

  const { org_id } = useSelector((state) => state.org);
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  // 🔹 Fetch blocks on open
  useEffect(() => {
    const fetchBlocks = async () => {
      try {
        const result = await getBlocksOfOrgId(org_id);
        if (result) setBlocks(result);
      } catch (err) {
        console.error("Fetch blocks error:", err);
        toast.error("Failed to load blocks");
      }
    };
    if (modalMode !== "remove") {
      fetchBlocks();
    }
  }, [org_id, modalMode]);

  // 🔹 Fetch parents when going to step 2
  const goToStep2 = async () => {
    if (!deviceName) return toast.error("Device name required");
    if (modalMode === "qr" && !tokenId)
      return toast.error("Device token required");

    try {
      const data = {
        org_id,
        token_id: tokenId || device?.token_id,
        device_id: device?.device_id,
        // Only send block_id if it's provided
        ...(selectedBlockId && { block_id: selectedBlockId }),
      };
      const result = await getDeviceParents(data, token);
      if (result) {
        setParents(result);
        setStep(2);
      }
    } catch (err) {
      toast.error("Failed to fetch parent devices");
    }
  };

  // 🔹 Register Device
  const handleRegister = async () => {
    const data = {
      token_id: tokenId,
      org_id,
      device_name: deviceName,
      // Only send block_id if it's provided
      ...(selectedBlockId && { block_id: selectedBlockId }),
      parent_id: parentId || null,
    };

    try {
      const result = await deviceRegister(data, token);
      if (result) {
        dispatch(setDevices(result));
        // toast.success("Device registered successfully!");
        setModalMode(null);
      }
    } catch (err) {
      // toast.error("Device registration failed");
    }
  };

  // 🔹 Update Device
  const handleUpdate = async () => {
    if (!device) return;

    const data = {
      device_id: device.device_id,
      device_name: deviceName,
      org_id,
      // Only send block_id if it's provided
      ...(selectedBlockId && { block_id: selectedBlockId }),
      parent_id: parentId || null,
    };

    try {
      const result = await deviceUpdate(data, token);
      if (result) {
        dispatch(setDevices(result));
        // toast.success("Device updated successfully!");
        setModalMode(null);
      }
    } catch (err) {
      // toast.error("Device update failed");
      console.error("Err: ",err)
    }
  };

  // 🔹 Delete Device
  const handleDelete = async () => {
    if (!device) return;

    try {
      const result = await deviceDelete({ device_id: device.device_id }, token);
      if (result) {
        dispatch(setDevices(result));
        // toast.success("Device deleted successfully!");
        setModalMode(null);
      }
    } catch (err) {
      toast.error("Device deletion failed");
    }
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

        {/* Title */}
        <h2 className="text-xl font-semibold mb-4">
          {modalMode === "qr" &&
            (step === 1 ? "QR Register Device" : "Select Parent Device")}
          {modalMode === "update" &&
            (step === 1 ? "Update Device" : "Select Parent Device")}
          {modalMode === "remove" && "Remove Device"}
        </h2>

        {/* Remove Confirmation */}
        {modalMode === "remove" ? (
          <>
            <p className="mb-4">
              Are you sure you want to remove device{" "}
              <strong>{device?.device_name || device?.device_id}</strong>?
            </p>
            <div className="flex justify-end gap-3">
              <button
                onClick={() => setModalMode(null)}
                className="px-4 py-2 border rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={handleDelete}
                className="px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700"
              >
                Remove
              </button>
            </div>
          </>
        ) : (
          <>
            {step === 1 && (
              <>
                {/* Block Selection */}
                <label className="block mb-2 text-sm font-medium">
                  Select Block
                </label>
                <select
                  value={selectedBlockId}
                  onChange={(e) => setSelectedBlockId(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 mb-4"
                >
                  <option value="" disabled>
                    Choose a block
                  </option>
                  {blocks.map((block) => (
                    <option key={block.block_id} value={block.block_id}>
                      {block.block_name}
                    </option>
                  ))}
                </select>

                {/* Device Token (only in QR register) */}
                {modalMode === "qr" && (
                  <>
                    <label className="block mb-2 text-sm font-medium">
                      Device Token
                    </label>
                    <input
                      type="text"
                      value={tokenId}
                      onChange={(e) => setTokenId(e.target.value)}
                      className="w-full border rounded-lg px-3 py-2 mb-4"
                    />
                  </>
                )}

                {/* Device Name */}
                <label className="block mb-2 text-sm font-medium">
                  Device Name
                </label>
                <input
                  type="text"
                  value={deviceName}
                  onChange={(e) => setDeviceName(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 mb-4"
                />

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setModalMode(null)}
                    className="px-4 py-2 border rounded-lg"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={goToStep2}
                    className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700"
                  >
                    Next
                  </button>
                </div>
              </>
            )}

            {step === 2 && (
              <>
                {/* Parent Selection */}
                <label className="block mb-2 text-sm font-medium">
                  Select Parent Device (optional)
                </label>
                <select
                  value={parentId}
                  onChange={(e) => setParentId(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 mb-4"
                >
                  <option value="">No parent</option>
                  {parents.map((p) => (
                    <option
                      key={p.device_id}
                      value={p.device_id}
                      className="text-black"
                    >
                      {p.device_name}
                    </option>
                  ))}
                </select>

                <div className="flex justify-end gap-3">
                  <button
                    onClick={() => setStep(1)}
                    className="px-4 py-2 border rounded-lg"
                  >
                    Back
                  </button>
                  <button
                    onClick={
                      modalMode === "qr" ? handleRegister : handleUpdate
                    }
                    className="px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700"
                  >
                    {modalMode === "qr"
                      ? "Register Device"
                      : "Update Device"}
                  </button>
                </div>
              </>
            )}
          </>
        )}
      </div>
    </div>
  );
};

export default QrRegisterModal;
