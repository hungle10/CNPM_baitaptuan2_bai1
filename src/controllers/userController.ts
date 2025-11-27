import { Request, Response } from "express";
import { userService } from "../services/userService";


export const showHomePage = (req: Request, res: Response) => {
  res.render("index");
};


export const showAddUserForm = (req: Request, res: Response) => {
  res.render("addUser");
};


export const createUser = async (req: Request, res: Response) => {
  try {

    // require password when creating
    if (!req.body.password) {
      return res.status(400).render("addUser", {
        errors: ["Mật khẩu không được để trống"],
        user: req.body,
      });
    }

    const validation = userService.validateUserData(req.body);
    if (!validation.isValid) {
      return res.status(400).render("addUser", {
        errors: validation.errors,
        user: req.body,
      });
    }


    const emailExists = await userService.isEmailExists(req.body.email);
    if (emailExists) {
      return res.status(400).render("addUser", {
        errors: ["Email đã tồn tại"],
        user: req.body,
      });
    }

    await userService.createUser(req.body);
    res.redirect("/users");
  } catch (error) {
    console.error("Create user error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Có lỗi xảy ra";
    res.status(500).render("addUser", {
      errors: [errorMessage],
      user: req.body,
    });
  }
};


export const getAllUsers = async (req: Request, res: Response) => {
  try {
    const users = await userService.getAllUsers();
    res.render("listUser", { users });
  } catch (error) {
    console.error("Get users error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Có lỗi xảy ra";
    res.status(500).render("listUser", {
      users: [],
      error: errorMessage,
    });
  }
};


export const editUserForm = async (req: Request, res: Response) => {
  try {
    const user = await userService.getUserById(req.params.id);
    res.render("editUser", { user });
  } catch (error) {
    console.error("Get user error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Không tìm thấy user";
    res.status(404).render("editUser", {
      user: null,
      error: errorMessage,
    });
  }
};


export const updateUser = async (req: Request, res: Response) => {
  try {

    const validation = userService.validateUserData(req.body);
    if (!validation.isValid) {
      const user = await userService.getUserById(req.params.id);
      const userObj = user ? JSON.parse(JSON.stringify(user)) : null;
      return res.status(400).render("editUser", {
        errors: validation.errors,
        user: { ...(userObj || {}), ...req.body },
      });
    }

   
    const emailExists = await userService.isEmailExists(
      req.body.email,
      req.params.id
    );
    if (emailExists) {
      const user = await userService.getUserById(req.params.id);
      const userObj = user ? JSON.parse(JSON.stringify(user)) : null;
      return res.status(400).render("editUser", {
        errors: ["Email đã tồn tại"],
        user: { ...(userObj || {}), ...req.body },
      });
    }

    await userService.updateUser(req.params.id, req.body);
    res.redirect("/users");
  } catch (error) {
    console.error("Update user error:", error);
    const errorMessage =
      error instanceof Error ? error.message : "Có lỗi xảy ra";
    try {
      const user = await userService.getUserById(req.params.id);
      const userObj = user ? JSON.parse(JSON.stringify(user)) : null;
      res.status(500).render("editUser", {
        errors: [errorMessage],
        user: { ...(userObj || {}), ...req.body },
      });
    } catch {
      res.redirect("/users");
    }
  }
};

export const deleteUser = async (req: Request, res: Response) => {
  try {
    await userService.deleteUser(req.params.id);
    res.redirect("/users");
  } catch (error) {
    console.error("Delete user error:", error);
    // Redirect về danh sách với thông báo lỗi (có thể implement flash messages)
    res.redirect("/users");
  }
};
