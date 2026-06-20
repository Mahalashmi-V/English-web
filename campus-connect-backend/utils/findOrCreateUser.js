import User from "../models/User.js";

/**
 * Returns the first User document, creating a default one if none exists.
 *
 * @param {Object} [defaults] - Fields for the fallback user.
 * @returns {Promise<import('mongoose').Document>}
 */
export async function findOrCreateUser(defaults = {}) {
  let user = await User.findOne();
  if (!user) {
    user = await User.create({
      name: "User",
      email: "",
      profileCompleted: false,
      ...defaults,
    });
  }
  return user;
}
