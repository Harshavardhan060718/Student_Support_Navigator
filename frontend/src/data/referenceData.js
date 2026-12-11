// Reference data used by filters, dropdowns and the demo login.
// When Supabase is added, these can be replaced by lookup-table queries.

export const CATEGORIES = [
  "Academic",
  "Mental Health",
  "Financial",
  "Technical",
  "Administrative",
  "Personal",
];

export const URGENCIES = ["High", "Medium", "Low"];

export const STATUSES = ["Submitted", "Assigned", "In Progress", "Resolved"];

export const DEPARTMENTS = [
  "Academic Support",
  "Counselling Services",
  "Financial Aid",
  "IT Support",
  "Student Affairs",
  "Registrar's Office",
];

export const STAFF_MEMBERS = [
  { id: "STF01", name: "Anita Menon", department: "Academic Support" },
  { id: "STF02", name: "Dr. Rohan Iyer", department: "Counselling Services" },
  { id: "STF03", name: "Farah Siddiqui", department: "Financial Aid" },
  { id: "STF04", name: "Vikram Desai", department: "IT Support" },
  { id: "STF05", name: "Lakshmi Narayanan", department: "Student Affairs" },
  { id: "STF06", name: "Imran Qureshi", department: "Registrar's Office" },
];

// Labels for each kind of event recorded in a request's timeline.
export const ACTION_TYPES = {
  submitted: "Request submitted",
  acknowledged: "Request acknowledged",
  department_assigned: "Department assigned",
  staff_assigned: "Staff member assigned",
  status_changed: "Status changed",
  resolved: "Request resolved",
};

// Mock authentication only. There is no real credential check anywhere.
export const DEMO_STAFF = {
  name: "Anita Menon",
  email: "anita.menon@university.edu",
  role: "Student Support Officer",
};
