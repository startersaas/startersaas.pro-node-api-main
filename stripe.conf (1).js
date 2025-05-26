// stripe.conf.js
const stripeConf = {
    publicKey: "pk_test_51Q4ZhjLL92EGdmB0nCiwXmOndWwlYlVPaJYPyNkd24EXmA7FEiKqz7aGor63trxGwngsr5hj5A91FVIHX3cn9EB1009cOH3gXl",
    plans: [
        {
            id: "price_1Qt5MdLL92EGdmB0pT0WJCZ2",
            title: "basic",
            price: 199,
            currency: "usd",
            features: ["basic"],
            monthly: true,
            planType: "basic",
        },
        {
            id: "price_1Qt5NDLL92EGdmB0TQk0uzoU",
            title: "basic",
            price: 1999.0,
            currency: "usd",
            features: ["basic"],
            monthly: false,
            planType: "basic",
        },
        {
            id: "price_1Qt5NdLL92EGdmB0bpJj0Y9d",
            title: "premium",
            price: 299,
            currency: "usd",
            features: ["premium"],
            monthly: true,
            planType: "premium",
        },
        {
            id: "price_1Qt5OHLL92EGdmB0qWP4TAaf",
            title: "premium",
            price: 2999.0,
            currency: "usd",
            features: ["premium"],
            monthly: false,
            planType: "premium",
        },
        {
            id: "price_1Qt5OrLL92EGdmB0XiZcmDJr",
            title: "pro",
            price: 499,
            currency: "usd",
            features: ["pro"],
            monthly: true,
            planType: "pro",
        },
        {
            id: "price_1Qt5PRLL92EGdmB0d8oMciyM",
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