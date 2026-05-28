import Notification from "../models/Notification.js";
import { ALL_ROLES } from "../config/roles.js";

export function notifyAll({ company, title, message, type = "general", actionUrl }) {
  return Notification.create({ company, title, message, type, audienceRoles: ALL_ROLES, actionUrl });
}

export function notifyRoles({ company, title, message, type = "general", audienceRoles, actionUrl }) {
  return Notification.create({ company, title, message, type, audienceRoles, actionUrl });
}

export function notifyUsers({ company, title, message, type = "general", recipients, actionUrl }) {
  return Notification.create({ company, title, message, type, recipients, actionUrl });
}
