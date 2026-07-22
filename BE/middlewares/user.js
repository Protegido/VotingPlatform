import { authorize } from "./roles.js";

// Voting: the one thing "user" accounts do. Organizers and admins are
// intentionally excluded under the strict role-separation model.
const userOnly = authorize("user");

export { userOnly };
