import { authorize } from "./roles.js";

// Competition ownership: Award, Category, and Nominee creation/management.
// Deliberately does NOT include platform supervision (users, monetization) -
// that's the admin's job under the strict role-separation model.
const organizerOnly = authorize("organizers");

export { organizerOnly };
