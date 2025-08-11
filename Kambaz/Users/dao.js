import { v4 as uuidv4 } from "uuid";
import model from "./model.js";

// Create user - generate uuid for _id explicitly (optional)
export const createUser = async (user) => {
  // Prevent incoming _id from overwriting
  const { _id, ...userData } = user;

  // If you want to use UUID instead of Mongo ObjectId:
  const newUser = { ...userData, _id: uuidv4() };

  return await model.create(newUser);
};

// Find user by ID - returns a Promise with user or null
export const findUserById = (userId) => model.findById(userId);


// Find user by loginId (not username)
export const findUserByUsername = (loginId) => {
  return model.findOne({ loginId }).exec();
};

// Find user by loginId and password (password must equal loginId - dummy check)
export const findUserByCredentials = (loginId, password) => {
  if (password !== loginId) {
    return Promise.resolve(null);
  }
  return model.findOne({ loginId }).exec();
};


// Delete user by ID, returns delete result Promise
export const deleteUser = (userId) => model.deleteOne({ _id: userId });



// Find all users
export const findAllUsers = () => model.find().exec();

// Find users by role
export const findUsersByRole = (role) => model.find({ role }).exec();
export const findUsersByPartialName = (partialName) => {
  const regex = new RegExp(partialName, "i"); // case-insensitive regex
  return model.find({
    $or: [
      { firstName: { $regex: regex } },
      { lastName: { $regex: regex } }
    ]
  }).exec();
};
export const updateUser = (userId, user) => model.updateOne({ _id: userId }, { $set: user });
