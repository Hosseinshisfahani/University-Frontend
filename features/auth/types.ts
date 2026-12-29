export type InstituteRole = "admin" | "staff" | "member";

export type Membership = {
  institute: string;
  roles: InstituteRole[];
};

export type User = {
  id: number;
  username: string;
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  is_staff: boolean;
  date_joined: string;
  groups: string[];
  memberships?: Membership[];
};

export type LoginCredentials = {
  username: string;
  password: string;
};

export type RegisterCredentials = {
  username: string;
  password: string;
  password_confirm: string;
  email?: string;
  first_name?: string;
  last_name?: string;
  phone: string;
  otp: string;
  institute?: string;
};

export type PhonePayload = { phone: string };

export type PasswordResetConfirm = {
  phone: string;
  otp: string;
  password: string;
  password_confirm: string;
};

export type LoginResponse = {
  user: User;
};

export type RegistrationGift = {
  campaign: string;
  amount: string;
  currency: "IRR";
  message: string;
};

export type RegisterResponse = LoginResponse & {
  registration_gift: RegistrationGift | null;
};

export const PSY_PATIENT_GROUP = "psy_patient";
export const PSY_THERAPIST_GROUP = "psy_therapist";
export const PSY_ADMIN_GROUP = "psy_admin";

export function userHasGroup(user: User | null | undefined, group: string): boolean {
  return Boolean(user?.groups?.includes(group));
}

const PSY_ROLE_GROUP: Record<InstituteRole, string> = {
  admin: PSY_ADMIN_GROUP,
  staff: PSY_THERAPIST_GROUP,
  member: PSY_PATIENT_GROUP,
};

/** Membership is authoritative. Groups are the fallback until /auth/me/ is refreshed. */
export function hasInstituteRole(
  user: User | null | undefined,
  institute: string,
  role: InstituteRole,
): boolean {
  if (!user) return false;
  if (user.memberships == null) return userHasGroup(user, PSY_ROLE_GROUP[role]);
  return user.memberships.some(
    (membership) =>
      membership.institute === institute && membership.roles.includes(role),
  );
}

export function isPsyPatient(user: User | null | undefined): boolean {
  return hasInstituteRole(user, "psy", "member");
}

export function isPsyTherapist(user: User | null | undefined): boolean {
  return hasInstituteRole(user, "psy", "staff");
}

/** Psy admin membership. Platform staff is not a clinic bypass. */
export function isPsyAdmin(user: User | null | undefined): boolean {
  return hasInstituteRole(user, "psy", "admin");
}

/** Role home inside the psychology institute, or null if the user has no portal. */
export function portalHomeForUser(user: User | null | undefined): string | null {
  if (!user) return null;
  if (isPsyAdmin(user)) return "/admin/overview";
  if (isPsyTherapist(user)) return "/therapist/overview";
  if (isPsyPatient(user)) return "/patient/overview";
  return null;
}

/** Whether this user may open an in-app portal path (`/admin`, `/therapist`, `/patient`). */
export function canAccessPortalPath(
  user: User | null | undefined,
  path: string,
): boolean {
  if (path.startsWith("/admin")) return isPsyAdmin(user);
  if (path.startsWith("/therapist")) return isPsyTherapist(user);
  if (path.startsWith("/patient")) return isPsyPatient(user);
  return false;
}
