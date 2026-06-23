import type { ContactFormValues } from "@/lib/validation/contact";

export type DeliveryResult =
  | { status: "sent" }
  | { status: "unavailable"; reason: string };

type DeliveryMessage = Omit<ContactFormValues, "company">;

export async function deliverContactMessage(
  message: DeliveryMessage,
): Promise<DeliveryResult> {
  void message;
  if (
    process.env.CONTACT_DELIVERY_MODE === "development" &&
    process.env.NODE_ENV !== "production"
  ) {
    return { status: "sent" };
  }

  return {
    status: "unavailable",
    reason:
      "Message delivery is not configured yet. Connect this function to Resend, Formspree, or another provider.",
  };
}
