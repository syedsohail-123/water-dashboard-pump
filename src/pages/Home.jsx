import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { acceptInvite, getAllOrgsOfUser } from "../api/operations/userApis";
import { useNavigate } from "react-router-dom";
import CreateOrgModel from "../components/org/CreateOrgModel";
import { setUserOrgs } from "../slice/userSlice";
import { roleStatus } from "../utils/constants";
import toast from "react-hot-toast";
import { setOrgId } from "../slice/orgSlice";

const Home = () => {
  const { token } = useSelector((state) => state.auth);
  const { userOrgs } = useSelector((state) => state.user);
  const [createOrg, setCreateOrg] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const fetchGetAllOrg = async () => {
      const result = await getAllOrgsOfUser(token);
      dispatch(setUserOrgs(result));
      console.log("result array: ", result);
    };
    if (token) {
      fetchGetAllOrg();
    }
  }, [token, dispatch]);
  const handleEnterOrg = async (org)=>{
    console.log(" org: ",org);
    if(org.status === roleStatus.PENDING){
      // handle accepte
      const result = await acceptInvite(org.org_id,token);
      if(result){
        dispatch(setUserOrgs(result));
      }

    }else if (org.status === roleStatus.ACTIVE){
      dispatch(setOrgId(org.org_id))
      navigate(`/org/${org.org_id}`)
    }else{
      toast.error("Account is deactivated or not responding!")
    }
  }
  return (
    <>
      <div className="p-6">
        <h1 className="text-2xl font-bold mb-4">Your Organizations</h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* First card: Create Org */}
          <div
            className="flex items-center justify-center h-36 border-2 border-dashed rounded-2xl cursor-pointer hover:bg-gray-50 transition"
            onClick={() => setCreateOrg(true)}
          >
            <span className="text-gray-500 font-medium">
              + Create Organization
            </span>
          </div>

          {/* Org cards */}
          {userOrgs?.map((org) => (
            <div
              key={org.org_id}
              className="p-5 border rounded-2xl shadow-sm hover:shadow-md transition bg-white flex flex-col justify-between"
            >
              {/* Org Info */}
              <div>
                <h2 className="text-lg font-bold text-slate-800 mb-2">
                  {org.orgName || "Unnamed Org"}
                </h2>
                <p className="text-sm text-gray-500 break-all">
                  <span className="font-medium">Org ID:</span> {org.org_id}
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  <span className="font-medium">Role:</span> {org.role}
                </p>
                <p className="text-sm text-gray-600">
                  <span className="font-medium">Status:</span> {org.status}
                </p>
              </div>

              {/* Enter Button */}
              <button
                className="mt-4 px-4 py-2 bg-blue-600 text-white text-sm font-medium rounded-xl shadow hover:bg-blue-700 hover:shadow-md transition"
                onClick={() => handleEnterOrg(org)}
              >
                Enter
               {/* {org.role===roleStatus.PENDING && "Accept"}
               {org.role===roleStatus.ACTIVE && "Enter"} */}
               {/* {org.role===roleStatus.DEACTIVE && "Deactivated"} */}
              </button>
            </div>
          ))}
        </div>
      </div>

      {createOrg && <CreateOrgModel setCreateOrg={setCreateOrg} />}
    </>
  );
};

export default Home;
