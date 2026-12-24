export const contactReasons = [
  { value: "hiring", label: "Hiring" },
  { value: "freelance", label: "Freelance" },
  { value: "consultation", label: "Consultation" },
  { value: "other", label: "Other" },
] as const;

export type ContactReason = (typeof contactReasons)[number]["value"];

export const contactLimits = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  message: { min: 10, max: 5000 },
} as const;

export type ContactField = "name" | "email" | "reason" | "message";

export type ContactState =
  | { status: "idle" }
  | { status: "success" }
  | {
      status: "error";
      message: string;
      fieldErrors?: Partial<Record<ContactField, string>>;
      values?: Record<ContactField, string>;
    };
