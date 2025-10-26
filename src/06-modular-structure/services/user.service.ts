/**
 * User Service
 * 
 * Contains business logic for user operations
 */

interface User {
  id: number;
  name: string;
  email: string;
  createdAt: string;
}

export class UserService {
  private users: User[] = [
    {
      id: 1,
      name: 'John Doe',
      email: 'john@example.com',
      createdAt: new Date().toISOString(),
    },
  ];

  getAllUsers() {
    return {
      users: this.users,
      total: this.users.length,
    };
  }

  getUserById(id: number) {
    const user = this.users.find((u) => u.id === id);
    
    if (!user) {
      throw new Error(`User with ID ${id} not found`);
    }
    
    return user;
  }

  createUser(data: { name: string; email: string }) {
    const newUser: User = {
      id: this.users.length + 1,
      name: data.name,
      email: data.email,
      createdAt: new Date().toISOString(),
    };
    
    this.users.push(newUser);
    return newUser;
  }

  updateUser(id: number, data: Partial<{ name: string; email: string }>) {
    const userIndex = this.users.findIndex((u) => u.id === id);
    
    if (userIndex === -1) {
      throw new Error(`User with ID ${id} not found`);
    }
    
    this.users[userIndex] = {
      ...this.users[userIndex],
      ...data,
    };
    
    return this.users[userIndex];
  }

  deleteUser(id: number) {
    const userIndex = this.users.findIndex((u) => u.id === id);
    
    if (userIndex === -1) {
      throw new Error(`User with ID ${id} not found`);
    }
    
    const deletedUser = this.users[userIndex];
    this.users.splice(userIndex, 1);
    
    return {
      message: 'User deleted successfully',
      user: deletedUser,
    };
  }
}
