import { useState } from "react";
import toast from "react-hot-toast";
import { useDispatch, useSelector } from "react-redux";
import { deviceRegister } from "../../api/operations/deviceApis";
import { setDevices } from "../../slice/deviceSlice";

const QrRegisterModal = ({ setModalMode }) => {
  const [blockNo, setBlockNo] = useState("A");
  const [deviceName, setDeviceName] = useState("");
  const [parentId, setParentId] = useState("");
  const [token_id,setTokenId] = useState("");
  const { org_id } = useSelector((state) => state.org);
  const { token } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  const handleRegister = async () => {
    if (!deviceName) return toast.error("Device name required");
    const data = {
        token_id ,device_name:deviceName,
        block_no:blockNo,
         parent_id:parentId
    }
    const result  = await deviceRegister(data,token)
    if(result){
        dispatch(setDevices(result));
        toast.success("Device registered with QR successfully!");
        setModalMode(null);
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

        <h2 className="text-xl font-semibold mb-4">QR Register Device</h2>

        <label className="block mb-2 text-sm font-medium">Block No</label>
        <select
          value={blockNo}
          onChange={(e) => setBlockNo(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mb-4 bg-gray-100"
          disabled
        >
          <option value="A">A</option>
          <option value="B">B</option>
        </select>
        <label className="block mb-2 text-sm font-medium">Device Token</label>
        <input type="text"
         placeholder="Enter token id"
            value={token_id}
            onChange={(e)=>setTokenId(e.target.value)}
            className="w-full border rounded-lg px-3 py-2 mb-4"
            />

        <label className="block mb-2 text-sm font-medium">Device Name</label>
        <input
          type="text"
          placeholder="Enter device name"
          value={deviceName}
          onChange={(e) => setDeviceName(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mb-4"
        />

        <label className="block mb-2 text-sm font-medium">Parent ID</label>
        <input
          type="text"
          placeholder="Enter parent ID (optional)"
          value={parentId}
          onChange={(e) => setParentId(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 mb-4"
        />

        <button
          onClick={handleRegister}
          className="w-full py-2 rounded-lg text-white bg-green-600 hover:bg-green-700"
        >
          Register Device
        </button>
      </div>
    </div>
  );
};

export default QrRegisterModal;
