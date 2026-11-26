import { signHmac } from "../helper/helper.js";

export const authorizationMiddleware = (res, req, next) => {
  const string = res.headers.authorization || "";

  if (string == signHmac(process.env.PRIVATE_HEADER_AUTHORIZATION_PASS)) next();
};
