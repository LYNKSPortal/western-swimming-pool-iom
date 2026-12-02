export type PersonDetails = {
  title: string;
  firstName: string;
  lastName: string;
  preferredName: string;
  gender: string;
  addressLine1: string;
  addressLine2: string;
  addressLine3: string;
  city: string;
  postcode: string;
  county: string;
  email: string;
  additionalEmails: string;
  phoneType: string;
  phone: string;
  additionalPhones: string;
  medicalConsent: boolean;
  medicalConditions: string;
  medicalNotes: string;
};

export const titleOptions = ["Mr", "Mrs", "Ms", "Miss", "Dr", "Mx", "Other"];
export const genderOptions = ["Not set", "Male", "Female"];
export const phoneTypeOptions = ["Home", "Mobile", "Work"];

export function emptyPerson(): PersonDetails {
  return {
    title: titleOptions[0],
    firstName: "",
    lastName: "",
    preferredName: "",
    gender: genderOptions[0],
    addressLine1: "",
    addressLine2: "",
    addressLine3: "",
    city: "",
    postcode: "",
    county: "",
    email: "",
    additionalEmails: "",
    phoneType: phoneTypeOptions[0],
    phone: "",
    additionalPhones: "",
    medicalConsent: false,
    medicalConditions: "",
    medicalNotes: "",
  };
}

export function displayName(person: Pick<PersonDetails, "title" | "firstName" | "lastName">) {
  return [person.title, person.firstName, person.lastName].filter(Boolean).join(" ");
}

/** Parses a DD/MM/YYYY string into a Date, or null if invalid. */
export function parseDob(value: string): Date | null {
  const match = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(value.trim());
  if (!match) return null;
  const day = Number(match[1]);
  const month = Number(match[2]);
  const year = Number(match[3]);
  const date = new Date(year, month - 1, day);
  if (date.getFullYear() !== year || date.getMonth() !== month - 1 || date.getDate() !== day) {
    return null;
  }
  return date;
}

/** Age in whole years from a Date of birth, or null when dob is invalid/future. */
export function ageFromDob(value: string): number | null {
  const dob = parseDob(value);
  if (!dob) return null;
  const now = new Date();
  let age = now.getFullYear() - dob.getFullYear();
  const beforeBirthday =
    now.getMonth() < dob.getMonth() ||
    (now.getMonth() === dob.getMonth() && now.getDate() < dob.getDate());
  if (beforeBirthday) age -= 1;
  return age >= 0 ? age : null;
}

export function normalizePerson(person: PersonDetails): PersonDetails {
  const normalized: PersonDetails = {
    ...person,
    firstName: person.firstName.trim(),
    lastName: person.lastName.trim(),
    preferredName: person.preferredName.trim(),
    addressLine1: person.addressLine1.trim(),
    addressLine2: person.addressLine2.trim(),
    addressLine3: person.addressLine3.trim(),
    city: person.city.trim(),
    postcode: person.postcode.trim(),
    county: person.county.trim(),
    email: person.email.trim(),
    additionalEmails: person.additionalEmails.trim(),
    phone: person.phone.trim(),
    additionalPhones: person.additionalPhones.trim(),
    medicalConditions: person.medicalConditions.trim(),
    medicalNotes: person.medicalNotes.trim(),
  };
  if (!normalized.medicalConsent) {
    normalized.medicalConditions = "";
    normalized.medicalNotes = "";
  }
  return normalized;
}
