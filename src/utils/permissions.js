export const DEFAULT_PERMISSIONS = {
  add: true,
  edit: false,
  delete: false,
  reports: false,
  limits: false,
  backup: false,
  print: true,
  addNew: false,
};

export const OWNER_PERMISSIONS = {
  add: true,
  edit: true,
  delete: true,
  reports: true,
  limits: true,
  backup: true,
  print: true,
  addNew: false,
};

export const TECH_TEAM_PERMISSIONS = {
  add: true,
  edit: true,
  delete: true,
  reports: true,
  limits: true,
  backup: true,
  print: true,
  addNew: true,
};

export const roleDefaults = (role) => {
  switch (role) {
    case "Owner":
      return OWNER_PERMISSIONS;
    case "Technical Team":
      return TECH_TEAM_PERMISSIONS;
    case "Staff":
      return { ...DEFAULT_PERMISSIONS, edit: true, reports: true };
    case "Worker":
    default:
      return DEFAULT_PERMISSIONS;
  }
};
