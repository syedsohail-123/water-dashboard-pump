import { UserOrgRepository } from "../models/Models.js";


// get_all_orgs_of_user
export const getAllOrgsOfUser = async (req, res) => {
  try {
    const { email} = req.user;
    if(!email) return res.status(400).json({
        success:false,
        message:"email not their token missing or expire!"
    })
    
    const queryUserOrgTable = await UserOrgRepository.getByField("email",email);
    console.log("ALL ORGS: ",queryUserOrgTable)
    return res.status(200).json({
      success: true,
      orgs:queryUserOrgTable,
      message: "get all orgs"
    });
  } catch (error) {
    console.error("Error in get_all_orgs_of_user-b:", error);
    return res.status(500).json({
      success: false,
      message: "Internal server error",
      error: error.message,
    });
  }
};
