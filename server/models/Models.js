import { ddbDocClient } from "../config/db.js";
import { createRepository } from "./BaseModel.js";

export const UserRepository = createRepository(
  process.env.USER_TABLE, // "Users"
  ddbDocClient
);

export const OtpRepository = createRepository(
  process.env.OTP_TABLE, // "Users"
  ddbDocClient
);

// export const ProductRepository = createRepository(
//   process.env.PRODUCT_TABLE, // "Products"
//   ddbDocClient
// );