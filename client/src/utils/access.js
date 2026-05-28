export const roleLabels = {
  employee: "Employee",
  manager: "Manager",
  delivery_head: "Delivery Head",
  hr: "HR",
  admin: "Admin"
};

export function canManagePeople(role) {
  return ["manager", "delivery_head", "hr", "admin"].includes(role);
}

export function canManagePayroll(role) {
  return ["hr", "admin"].includes(role);
}

export function canAdminister(role) {
  return role === "admin";
}
