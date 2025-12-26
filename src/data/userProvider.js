const fs = require("fs");
const path = require("path");

class UserProvider {
  static index = {};

  static loadUsers() {
    const filePath = path.join(__dirname, "users.json");
    return JSON.parse(fs.readFileSync(filePath, "utf-8"));
  }

  static getUserByRole(role) {
    const users = this.loadUsers().filter((u) => u.role === role);
    if (!users.length) {
      throw new Error(`No users found for role: ${role}`);
    }

    if (!this.index[role]) {
      this.index[role] = 0;
    }

    const user = users[this.index[role] % users.length];
    this.index[role]++;
    return user;
  }
}

module.exports = { UserProvider };
