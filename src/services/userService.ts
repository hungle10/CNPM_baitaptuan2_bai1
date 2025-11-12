import User, { IUser } from "../models/userModel";

export class UserService {
  /**
   * Tạo user mới
   */
  async createUser(userData: Partial<IUser>): Promise<IUser> {
    try {
      const user = await User.create(userData);
      return user;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Không thể tạo user: ${error.message}`);
      }
      throw new Error("Không thể tạo user");
    }
  }

  /**
   * Lấy tất cả users
   */
  async getAllUsers(): Promise<IUser[]> {
    try {
      const users = await User.find().sort({ createdAt: -1 });
      return users;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Không thể lấy danh sách user: ${error.message}`);
      }
      throw new Error("Không thể lấy danh sách user");
    }
  }

  /**
   * Lấy user theo ID
   */
  async getUserById(id: string): Promise<IUser | null> {
    try {
      const user = await User.findById(id);
      if (!user) {
        throw new Error("Không tìm thấy user");
      }
      return user;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Không thể tìm user: ${error.message}`);
      }
      throw new Error("Không thể tìm user");
    }
  }

  /**
   * Cập nhật user
   */
  async updateUser(
    id: string,
    userData: Partial<IUser>
  ): Promise<IUser | null> {
    try {
      const updatedUser = await User.findByIdAndUpdate(id, userData, {
        new: true,
        runValidators: true,
      });
      if (!updatedUser) {
        throw new Error("Không tìm thấy user để cập nhật");
      }
      return updatedUser;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Không thể cập nhật user: ${error.message}`);
      }
      throw new Error("Không thể cập nhật user");
    }
  }

  /**
   * Xóa user
   */
  async deleteUser(id: string): Promise<boolean> {
    try {
      const deletedUser = await User.findByIdAndDelete(id);
      if (!deletedUser) {
        throw new Error("Không tìm thấy user để xóa");
      }
      return true;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Không thể xóa user: ${error.message}`);
      }
      throw new Error("Không thể xóa user");
    }
  }

  /**
   * Tìm kiếm user theo email
   */
  async findUserByEmail(email: string): Promise<IUser | null> {
    try {
      const user = await User.findOne({ email });
      return user;
    } catch (error) {
      if (error instanceof Error) {
        throw new Error(`Không thể tìm user theo email: ${error.message}`);
      }
      throw new Error("Không thể tìm user theo email");
    }
  }

  /**
   * Kiểm tra email có tồn tại không
   */
  async isEmailExists(email: string, excludeId?: string): Promise<boolean> {
    try {
      const query: any = { email };
      if (excludeId) {
        query._id = { $ne: excludeId };
      }
      const user = await User.findOne(query);
      return !!user;
    } catch (error) {
      return false;
    }
  }

  /**
   * Validate user data
   */
  validateUserData(userData: Partial<IUser>): {
    isValid: boolean;
    errors: string[];
  } {
    const errors: string[] = [];

    if (!userData.firstName || userData.firstName.trim().length === 0) {
      errors.push("Tên không được để trống");
    }

    if (!userData.lastName || userData.lastName.trim().length === 0) {
      errors.push("Họ không được để trống");
    }

    if (!userData.email || userData.email.trim().length === 0) {
      errors.push("Email không được để trống");
    } else if (!/^\S+@\S+\.\S+$/.test(userData.email)) {
      errors.push("Email không hợp lệ");
    }

    if (!userData.address || userData.address.trim().length === 0) {
      errors.push("Địa chỉ không được để trống");
    }

    return {
      isValid: errors.length === 0,
      errors,
    };
  }
}

// Export singleton instance
export const userService = new UserService();
