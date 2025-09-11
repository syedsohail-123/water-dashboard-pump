import React, { useState } from "react";
import toast from "react-hot-toast";
import { createOrg } from "../../api/operations/orgApis";
import { useDispatch, useSelector } from "react-redux";
import { setUserOrgs } from "../../slice/userSlice";

const CreateOrgModel = ({ setCreateOrg }) => {
    const { token} = useSelector(state=>state.auth)
    const dispatch = useDispatch();
  const [formData, setFormData] = useState({
    orgName: "",
    orgDesc: "",
    location: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async(e) => {
    e.preventDefault();
    const result = await createOrg(formData,token)
    if(result){
        dispatch(setUserOrgs(result));
        // toast.success("Create org")
    }
    // createHandler(formData); // pass form data to parent handler
    setCreateOrg(false); // close modal after creating
  };

  return (
    <div className="!mt-0 z-[100] h-screen w-screen overflow-auto grid place-items-center fixed inset-0 backdrop-blur-sm bg-black bg-opacity-40">
      <div className="my-5 sm:my-10 w-11/12 sm:max-w-[600px] rounded-2xl border border-slate-200 bg-white shadow-lg p-6">
        {/* Header */}
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-xl font-bold text-slate-800">Create Organization</h2>
          <button
            onClick={()=> setCreateOrg(false)}
            className="text-slate-500 hover:text-slate-700 text-lg font-bold"
          >
            ✕
          </button>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Organization Name
            </label>
            <input
              type="text"
              name="orgName"
              value={formData.orgName}
              onChange={handleChange}
              required
              className="w-full rounded-lg border border-slate-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter org name"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Description
            </label>
            <textarea
              name="orgDesc"
              value={formData.orgDesc}
              onChange={handleChange}
              rows="3"
              className="w-full rounded-lg border border-slate-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter description"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
              Location
            </label>
            <input
              type="text"
              name="location"
              value={formData.location}
              onChange={handleChange}
              className="w-full rounded-lg border border-slate-300 p-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter location"
            />
          </div>

          {/* Actions */}
          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={()=>setCreateOrg(false)}
              className="px-4 py-2 rounded-lg border border-slate-300 text-slate-600 hover:bg-slate-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 shadow"
            >
              Create
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateOrgModel;
