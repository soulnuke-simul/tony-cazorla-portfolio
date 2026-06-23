"use server";

import { deliverContactMessage } from "@/lib/contact/delivery";
import { contactSchema } from "@/lib/validation/contact";

export type ContactResponse =
  | { status: "idle" }
  | { status: "success"; message: string }
  | { status: "error"; message: string };

export async function submitContactForm(
  values: unknown,
): Promise<ContactResponse> {
  const parsed = contactSchema.safeParse(values);

  if (!parsed.success) {
    return {
      status: "error",
      message: "Review the highlighted fields and try again.",
    };
  }

  const { company, ...message } = parsed.data;

  if (company) {
    return {
      status: "success",
      message: "Thank you. Your message was received.",
    };
  }

  const delivery = await deliverContactMessage(message);

  if (delivery.status === "unavailable") {
    return { status: "error", message: delivery.reason };
  }

  return {
    status: "success",
    message: "Thanks for reaching out. Your message was sent successfully.",
  };
}
