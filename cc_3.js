
let customers = [
    { name: "Sam Darnold", email: "SamDarnold@gmail.com", purchases: ["Diamond Chain", "Diamond Grills"] },
    { name: "Jaxon Smith Njigba", email: "jsn@eyahoo.com", purchases: ["Diamond Ring"] },
    { name: "Kenneth Walker III", email: "K9@gmail.com", purchases: ["K9 Diamond Chain", "Seahawks Logo Diamond Chain", "Rainbow Diamond Grills"] }
];


customers.push({ name: "Copper Kupp", email: "CopperKupp@gmail.com", purchases: ["Red Diamond"] });
customers.shift(); 


customers[0].email = "JSN@gmail.com"; 


customers[1].purchases.push("Blue Diamond Chain");


console.log("--- Updated Customer List ---");
customers.forEach(customer => {
    console.log(`Customer: ${customer.name} | Email: ${customer.email} | Purchases: ${customer.purchases.length}`);
});