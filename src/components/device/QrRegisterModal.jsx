import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
// import { deviceRegister, getBlocks, getAllParents } from "../../api/operations/deviceApis";
import { setDevices } from "../../slice/deviceSlice";
import { deviceRegister, getDeviceParents } from "../../api/operations/deviceApis";
import { getBlocksOfOrgId } from "../../api/operations/blockApis";

const QrRegisterModal = ({ setModalMode }) => {
  const [blocks, setBlocks] = useState([]);
  const [parents, setParents] = useState([]);
  const [step, setStep] = useState(1);

  const [deviceName, setDeviceName] = useState("");
  const [selectedBlockId, setSelectedBlockId] = useState("");
  const [tokenId, setTokenId] = useState("");
  const [parentId, setParentId] = useState("");

  const { org_id } = useSelector((state) => state.org);
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  // 🔹 Fetch blocks on open
  useEffect(() => {
    const fetchBlocks = async () => {
      try {
        const result = await getBlocksOfOrgId(org_id);
        if (result) {
          setBlocks(result);
        }
      } catch (err) {
        console.error("F: ",err)
        toast.error("Failed to load blocks");
      }
    };
    fetchBlocks();
  }, [org_id, token]);

  // 🔹 Next step → fetch parents
  const handleNext = async () => {
    if (!selectedBlockId) return toast.error("Please select a block");
    if (!deviceName) return toast.error("Device name required");
    if (!tokenId) return toast.error("Device token required");

    try {
      const data = {
        org_id,
        token_id:tokenId,
        block_id:selectedBlockId
      }
      const result = await getDeviceParents(data, token);
      if(result){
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
      device_name: deviceName,
      block_id: selectedBlockId,
      parent_id: parentId || null,
    };

    try {
      const result = await deviceRegister(data, token);
      if (result) {
        dispatch(setDevices(result));
        toast.success("Device registered successfully!");
        setModalMode(null);
      }
    } catch (err) {
      toast.error("Device registration failed");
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

        <h2 className="text-xl font-semibold mb-4">
          {step === 1 ? "QR Register Device" : "Select Parent Device"}
        </h2>

        {step === 1 && (
          <>
            {/* Block Selection */}
            <label className="block mb-2 text-sm font-medium">Select Block</label>
            <select
              value={selectedBlockId}
              onChange={(e) => setSelectedBlockId(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-4"
            >
              <option value="" disabled>
                Choose a block
              </option>
              {blocks.map((block) => (
                <option key={block.block_id} className=" text-black" value={block.block_id}>
                  {block.block_name}
                </option>
              ))}
            </select>

            {/* Device Token */}
            <label className="block mb-2 text-sm font-medium">Device Token</label>
            <input
              type="text"
              placeholder="Enter token id"
              value={tokenId}
              onChange={(e) => setTokenId(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-4"
            />

            {/* Device Name */}
            <label className="block mb-2 text-sm font-medium">Device Name</label>
            <input
              type="text"
              placeholder="Enter device name"
              value={deviceName}
              onChange={(e) => setDeviceName(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-4"
            />

            <button
              onClick={handleNext}
              className="w-full py-2 rounded-lg text-white bg-blue-600 hover:bg-blue-700"
            >
              Next
            </button>
          </>
        )}

        {step === 2 && (
          <>
            {/* Parent Selection */}
            <label className="block mb-2 text-sm font-medium">Select Parent Device (optional)</label>
            <select
              value={parentId}
              onChange={(e) => setParentId(e.target.value)}
              className="w-full border rounded-lg px-3 py-2 mb-4"
            >
              <option value="">No parent</option>
              {parents.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name}
                </option>
              ))}
            </select>

            <button
              onClick={handleRegister}
              className="w-full py-2 rounded-lg text-white bg-green-600 hover:bg-green-700"
            >
              Register Device
            </button>
          </>
        )}
      </div>
    </div>
  );
};

export default QrRegisterModal;
