import { ddbDocClient } from "../config/db.js";
import { createRepository } from "./BaseModel.js";

export const UserRepository = createRepository(
  process.env.USER_TABLE, // "Users"
  ddbDocClient
);

export const OtpRepository = createRepository(
  process.env.OTP_TABLE, // "OTP_TABLE"
  ddbDocClient
);

export const OrgRepository = createRepository(
  process.env.ORG_TABLE, // "ORG_TABLE"
  ddbDocClient
);

export const UserOrgRepository = createRepository(
  process.env.USER_ORG_ROLE, // "USER_ORG_ROLE"
  ddbDocClient
);

// export const ProductRepository = createRepository(
//   process.env.PRODUCT_TABLE, // "Products"
//   ddbDocClient
// );