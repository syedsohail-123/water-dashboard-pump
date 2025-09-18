import React, { useState } from "react";
import { createBlock } from "../../api/operations/blockApis";
import { useSelector } from "react-redux";

const BlockModel = ({ setModalMode }) => {
  const [blockName, setBlockName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);
const {org_id} = useSelector(state=>state.org)
const {token} = useSelector(state=>state.auth)
  const createOrgblock = async () => {
    if (!blockName.trim()) {
      setError("Block name is required");
      return;
    }

    try {
      setLoading(true);
      const data = {
        block_name:blockName.trim(),
        org_id
      }
        const res = await createBlock(data,token)
      if( res){
        console.log("run this ",res)
          setModalMode(null);
      }
    
      // Close modal after success
    } catch (err) {
      setError(err.message || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="!mt-0 z-[100] h-screen w-screen overflow-auto grid place-items-center fixed inset-0 backdrop-blur-sm bg-black bg-opacity-40">
      <div className="my-5 sm:my-10 w-11/12 sm:max-w-[500px] rounded-2xl border border-slate-200 bg-white shadow-lg p-6 relative">
        <h2 className="text-xl font-semibold mb-4">Create Block</h2>

        <input
          type="text"
          value={blockName}
          onChange={(e) => setBlockName(e.target.value)}
          placeholder="Enter block name"
          className="w-full p-2 border rounded-lg mb-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
        />

        {error && <p className="text-red-500 text-sm mb-2">{error}</p>}

        <div className="flex justify-end gap-3">
          <button
            onClick={()=> setModalMode(null)}
            className="px-4 py-2 rounded-lg border border-gray-300 hover:bg-gray-100"
          >
            Cancel
          </button>
          <button
            onClick={createOrgblock}
            disabled={loading}
            className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 disabled:opacity-50"
          >
            {loading ? "Creating..." : "Create"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default BlockModel;
