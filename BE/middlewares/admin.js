import { authorize } from "./roles.js";

// Platform supervision: user management, monetization config, transaction oversight.
// Deliberately does NOT include competition creation (Award/Category/Nominee) -
// that's the organizer's job under the strict role-separation model.
const adminOnly = authorize("admin");

export { adminOnly };
