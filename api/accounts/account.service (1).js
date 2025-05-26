import Stripe from "stripe";
import BaseService from "../../services/base.service.js";
import Account from "./account.model.js";
const stripe = Stripe(process.env.STRIPE_SECRET_KEY);

class AccountService extends BaseService {
  getModel() {
    return Account;
  }

  async activate(user) {
    const account = await this.findById(user.accountId);
    try {
      const sCustomer = await stripe.customers.create({
        email: user.email,
        name: account.displayName,
        metadata: {
          companyName: account.companyName,
          address: account.companyBillingAddress,
          vat: account.companyVat,
          subdomain: account.subdomain,
          sdi: account.companySdi,
          pec: account.companyPec,
          phone: account.companyPhone,
          email: account.companyEmail,
          name: user.name,
          surname: user.surname,
        },
      });
      account.stripeCustomerId = sCustomer.id;
      account.save();
    } catch (error) {}
  }
  
  // Add new method to set or extend trial period
  async setTrialPeriod(accountId, daysFromNow) {
    try {
      console.log(`Setting trial period for account ${accountId} to ${daysFromNow} days from now`);
      
      // Calculate the new trial end date
      const trialEndDate = new Date();
      trialEndDate.setDate(trialEndDate.getDate() + daysFromNow);
      
      // Update the account with the new trial end date
      const result = await this.update(accountId, {
        trialPeriodEndsAt: trialEndDate
      });
      
      console.log(`Trial period updated successfully. New end date: ${trialEndDate}`);
      return result;
    } catch (error) {
      console.error('Error setting trial period:', error);
      throw error;
    }
  }
}

export default new AccountService();