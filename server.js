const math = require("./payment");
const createUser = require("./user");

console.log("Addition:", math.add(10, 5));

const user = createUser(
    "Alex",
    "alex@example.com"
);

console.log(user);
console.log(user.role)

const name = process.argv[2];

console.log(`Welcome ${name}`);

function startServer() {
    console.log("Backend server started");
}

startServer();
