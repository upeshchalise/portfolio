"use server";

import { getDb } from "@/db";
import { contactMessages } from "@/db/schema";

export type ContactFormState = {
  status: "idle" | "success" | "error";
  message: string;
  fieldErrors?: {
    name?: string;
    email?: string;
    message?: string;
  };
};

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function submitContactMessage(
  _previousState: ContactFormState,
  formData: FormData,
): Promise<ContactFormState> {
  const nameValue = formData.get("name");
  const emailValue = formData.get("email");
  const messageValue = formData.get("message");

  const name = typeof nameValue === "string" ? nameValue.trim() : "";
  const email = typeof emailValue === "string" ? emailValue.trim().toLowerCase() : "";
  const message = typeof messageValue === "string" ? messageValue.trim() : "";
  const fieldErrors: NonNullable<ContactFormState["fieldErrors"]> = {};

  if (name.length < 2 || name.length > 100) {
    fieldErrors.name = "Name must be between 2 and 100 characters.";
  }
  if (email.length > 254 || !emailPattern.test(email)) {
    fieldErrors.email = "Enter a valid email address.";
  }
  if (message.length < 10 || message.length > 5000) {
    fieldErrors.message = "Message must be between 10 and 5,000 characters.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return { status: "error", message: "Please correct the highlighted fields.", fieldErrors };
  }

  try {
    await getDb().insert(contactMessages).values({ name, email, message });
  } catch (error) {
    console.error("Failed to save contact message", error);
    return { status: "error", message: "We could not send your message. Please try again." };
  }

  return { status: "success", message: "Thanks for your message. It has been sent." };
}
