// api/subscriptions/subscription.router.js
import * as express from "express";
import { authenticateUsers } from "../../common/passport.js";
import ROLE from "../../api/users/role.model.js";
import { wrap } from "../../common/exceptions.js";
import authorizeRequest from "../../middlewares/authorizeRequest.middleware.js";
import subscriptionController from "./subscription.controller.js";

export default express
  .Router()
  .post(
    "/subscriptions",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.subscribe)
  )
  .delete(
    "/subscriptions",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.cancelSubscription)
  )
  .get(
    "/customers/me",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.getCustomer)
  )
  .get(
    "/customers/me/invoices",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.getCustomerInvoices)
  )
  .get(
    "/customers/me/cards",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.getCustomerCards)
  )
  .post(
    "/create-setup-intent",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.createSetupIntent)
  )
  .delete(
    "/cards",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.removeCreditCard)
  )
  .put(
    "/cards",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.setDefaultCreditCard)
  )
  .get("/plans", wrap(subscriptionController.getPlans))
  .post(
    "/create-customer-checkout-session",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.createCustomerCheckoutSession)
  )
  .post(
    "/create-customer-portal-session",
    authenticateUsers(),
    authorizeRequest([ROLE.ADMIN, ROLE.SUPER_ADMIN]),
    wrap(subscriptionController.createCustomerPortalSession)
  );