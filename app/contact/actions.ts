"use server";

import {
  contactLimits,
  contactReasons,
  type ContactField,
  type ContactState,
} from "@/lib/contact-form";
import { sendEmail } from "@/lib/email";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readField(formData: FormData, name: string): string {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function validate(values: Record<ContactField, string>) {
  const errors: Partial<Record<ContactField, string>> = {};
  const { name, email, message } = contactLimits;

  if (values.name.length < name.min || values.name.length > name.max) {
    errors.name = `Please enter your name (${name.min}–${name.max} characters).`;
  }
  if (values.email.length > email.max || !emailPattern.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (!contactReasons.some((reason) => reason.value === values.reason)) {
    errors.reason = "Please choose a reason.";
  }
  if (values.message.length < message.min || values.message.length > message.max) {
    errors.message = `Please write a message (${message.min}–${message.max} characters).`;
  }
  return errors;
}

export async function sendContactMessage(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Bots fill every field; real users never see this one. Pretend it worked.
  if (readField(formData, "company")) return { status: "success" };

  const values: Record<ContactField, string> = {
    name: readField(formData, "name"),
    email: readField(formData, "email"),
    reason: readField(formData, "reason"),
    message: readField(formData, "message"),
  };

  const fieldErrors = validate(values);
  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please fix the highlighted fields.", fieldErrors, values };
  }

  const reasonLabel = contactReasons.find((reason) => reason.value === values.reason)!.label;
  const sent = await sendEmail({ ...values, reason: reasonLabel });
  if (!sent) {
    return {
      status: "error",
      message: "Something went wrong. Please try again, or message me on LinkedIn.",
      values,
    };
  }

  return { status: "success" };
}
