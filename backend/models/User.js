// User Model placeholder
// This will be replaced with actual Mongoose model once MongoDB is configured

export class User {
  constructor(name, email, password) {
    this.name = name;
    this.email = email;
    this.password = password; // Should be hashed
    this.createdAt = new Date();
  }
}

export default User;
