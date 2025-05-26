// stripe.conf.js
const stripeConf = {
    // Test Stripe Public Key
    //publicKey: "pk_test_51Q4ZhjLL92EGdmB0nCiwXmOndWwlYlVPaJYPyNkd24EXmA7FEiKqz7aGor63trxGwngsr5hj5A91FVIHX3cn9EB1009cOH3gXl",
    
    // Live Stripe Public Key
    publicKey: "pk_live_51Q4ZhjLL92EGdmB0m2FBqLAAeLjzbEC3gI5YAFlwvcSBUeaQxCIt8UsIG6IIHSqfcNYhRUyoBzNBmJzhmQgqh2Fj00L5fslg1B",
    
    plans: [
        {
            id: "price_1R8YOALL92EGdmB0E4MEeiqq",
            title: "basic",
            price: 199,
            currency: "usd",
            features: ["basic"],
            monthly: true,
            planType: "basic",
        },
        {
            id: "price_1R8YQiLL92EGdmB0t0LA7IFc",
            title: "basic",
            price: 1999.0,
            currency: "usd",
            features: ["basic"],
            monthly: false,
            planType: "basic",
        },
        {
            id: "price_1R8YSALL92EGdmB0VW1G9Aau",
            title: "premium",
            price: 299,
            currency: "usd",
            features: ["premium"],
            monthly: true,
            planType: "premium",
        },
        {
            id: "price_1R8YSyLL92EGdmB04EKgewTk",
            title: "premium",
            price: 2999.0,
            currency: "usd",
            features: ["premium"],
            monthly: false,
            planType: "premium",
        },
        {
            id: "price_1R8YUXLL92EGdmB0GHg84YEa",
            title: "pro",
            price: 499,
            currency: "usd",
            features: ["pro"],
            monthly: true,
            planType: "pro",
        },
        {
            id: "price_1R8YV2LL92EGdmB0HDe2hh8U",
            title: "pro",
            price: 4999.0,
            currency: "usd",
            features: ["pro"],
            monthly: false,
            planType: "pro",
        },
    ],
};

export default stripeConf;