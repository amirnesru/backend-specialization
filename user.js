function registerUser(username, email) {
    return {
        username,
        email, 
        role: "user"
    };
}

module.exports = registerUser;