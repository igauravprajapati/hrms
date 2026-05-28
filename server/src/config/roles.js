export const ROLES = {
  EMPLOYEE: "employee",
  MANAGER: "manager",
  DELIVERY_HEAD: "delivery_head",
  HR: "hr",
  ADMIN: "admin"
};

export const ALL_ROLES = Object.values(ROLES);

export const PEOPLE_MANAGEMENT_ROLES = [ROLES.MANAGER, ROLES.DELIVERY_HEAD, ROLES.HR, ROLES.ADMIN];
export const HR_ADMIN_ROLES = [ROLES.HR, ROLES.ADMIN];
