import { users } from "../data/users.js";

/* GET ALL USERS */
export const getUser = (req, res) => {
  try {
    res.status(200).json({
      success: true,
      data: users
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* CREATE USER */
export const createUser = (req, res) => {
  try {
    const { name, email } = req.body;

    if (!name || !email) {
      return res.status(400).json({
        success: false,
        message: "name and email is required"
      });
    }

    const newUser = {
      id: Date.now().toString(),
      name,
      email
    };

    users.push(newUser);

    res.status(201).json({
      success: true,
      data: newUser
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* PUT – FULL UPDATE */
export const updateUser = (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const user = users.find(u => u.id === id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    user.name = name;
    user.email = email;

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* PATCH – PARTIAL UPDATE */
export const patchUser = (req, res) => {
  try {
    const { id } = req.params;
    const { name, email } = req.body;

    const user = users.find(u => u.id === id);

    if (!user) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    if (name) user.name = name;
    if (email) user.email = email;

    res.status(200).json({
      success: true,
      data: user
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* DELETE USER */
export const deleteUser = (req, res) => {
  try {
    const { id } = req.params;

    const index = users.findIndex(u => u.id === id);

    if (index === -1) {
      return res.status(404).json({
        success: false,
        message: "User not found"
      });
    }

    users.splice(index, 1);

    res.status(200).json({
      success: true,
      message: "User deleted successfully"
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message
    });
  }
};

/* MIDDLEWARE – VALIDATE USER ID */
export const validateUserId = (req, res, next) => {
  const { id } = req.params;

  if (!id || id.length < 5) {
    return res.status(400).json({
      success: false,
      message: "Invalid user ID"
    });
  }

  next();
};
