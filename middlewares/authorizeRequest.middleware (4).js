// middlewares/authorizeRequest.middleware.js
import { getStatusCode, getReasonPhrase, StatusCodes } from "http-status-codes";
import ApplicationError from "../libs/errors/application.error.js";

export default (allowedRoles, condition) => {
  return async (req, res, next) => {
    const user = req.user;

    if (!user) {
      throw new ApplicationError(
        getStatusCode("Unauthorized"), // Convert string to number (401)
        "Not authorized",
        StatusCodes.UNAUTHORIZED
      );
    }

    let isAllowed = Array.isArray(allowedRoles)
      ? allowedRoles.includes(user.role)
      : user.role === allowedRoles;
    if (condition && typeof condition === "function") {
      isAllowed = await condition(user, req);
    }

    if (isAllowed) {
      next();
    } else {
      throw new ApplicationError(
        getStatusCode("Forbidden"), // Convert string to number (403)
        "Access is forbidden",
        StatusCodes.FORBIDDEN
      );
    }
  };
};