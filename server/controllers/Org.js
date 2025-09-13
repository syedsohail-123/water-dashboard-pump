import { v4 as uuidv4 } from "uuid";
import { OrgRepository, UserOrgRepository } from "../models/Models.js";
import { roles, roleStatus } from "../utils/constants.js";
// create org
export const createOrg = async (req, res) => {
  try {
    // get email, orgName , orgDesc ,location 
    const {email} = req.user;
    const { orgName, orgDesc, location} = req.body;
    console.log("em: ",email, req.body)
    if(!email || !orgName || !orgDesc || !location){
        return res.status(404).json({
            success:false,
            message:"Some params  missing! "
        })
    }
    // generate uniuqe org_id uuid
    const org_id = uuidv4();
    console.log("Org_id : ",org_id)
    // create org
    const newOrg = await OrgRepository.create({
        createdBy:email,
        orgName,
        orgDesc,
        org_id,
        location
    })
    console.log("new org : ",newOrg);
    // create userOrg to add the entry of user and org
    const entryUserOrgRole = await UserOrgRepository.create({
        email,
        org_id,
        orgName,
        role:roles.SUPER_ADMIN,
        status:roleStatus.ACTIVE
    })

    console.log("Entry ",entryUserOrgRole);
    const queryUserOrgTable = await UserOrgRepository.getByField("email",email);
    return res.status(200).json({
      success: true,
      org_id,
      org:newOrg,
      orgs:queryUserOrgTable,
      message: "get all users"
    });
  } catch (error) {
    console.error("Error in get_all_users_of_org-b:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// update org
export const updateOrg = async (req, res) => {
  try {
    
    return res.status(200).json({
      success: true,
      message: "get all users"
    });
  } catch (error) {
    console.error("Error in get_all_users_of_org-b:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// deleteOrg
export const deleteOrg = async (req, res) => {
  try {
    
    return res.status(200).json({
      success: true,
      message: "get all users"
    });
  } catch (error) {
    console.error("Error in get_all_users_of_org-b:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// get Single org
export const getSingleOrg = async (req, res) => {
  try {
    
    return res.status(200).json({
      success: true,
      message: "get all users"
    });
  } catch (error) {
    console.error("Error in get_all_users_of_org-b:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};

// get all user of org
export const getAllUsersForOrg = async (req, res) => {
  try {
    const org_id = req.params.org_id;
    console.log("org id",org_id)
    if(!org_id){
      return res.status(400).json({
      success: false,
      message: "org_id not found!"
    });
  }
    const org = await OrgRepository.getById({ org_id});
    if(!org){
        return res.status(404).json({
          success:false,
          message:"Org not found!"
        })
    }
    const userOfOrgId = await UserOrgRepository.getByField("org_id",org_id);
    console.log("User of org_id: ",userOfOrgId)
    return res.status(200).json({
      success: true,
      users:userOfOrgId,
      message: "get all users"
    });
  } catch (error) {
    console.error("Error in get_all_users_of_org-b:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
