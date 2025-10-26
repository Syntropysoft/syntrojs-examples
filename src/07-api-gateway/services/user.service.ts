/**
 * User Microservice
 * 
 * This service runs independently and handles user-related operations
 * Communicates via NATS messaging
 */

export class UserMicroservice {
  private users = [
    { id: 1, name: 'John Doe', email: 'john@example.com' },
    { id: 2, name: 'Jane Smith', email: 'jane@example.com' },
  ];

  async getAllUsers() {
    return {
      success: true,
      data: this.users,
    };
  }

  async getUserById(id: number) {
    const user = this.users.find((u) => u.id === id);
    
    if (!user) {
      return {
        success: false,
        error: 'User not found',
      };
    }
    
    return {
      success: true,
      data: user,
    };
  }

  async createUser(data: { name: string; email: string }) {
    const newUser = {
      id: this.users.length + 1,
      ...data,
    };
    
    this.users.push(newUser);
    
    return {
      success: true,
      data: newUser,
    };
  }
}
