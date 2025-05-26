// stripe.conf.js
const stripeConf = {
    publicKey: "pk_live_51Q4ZhjLL92EGdmB0m2FBqLAAeLjzbEC3gI5YAFlwvcSBUeaQxCIt8UsIG6IIHSqfcNYhRUyoBzNBmJzhmQgqh2Fj00L5fslg1B",
    plans: [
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