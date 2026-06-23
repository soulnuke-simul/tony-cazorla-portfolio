import { describe, expect, it } from "vitest";
import { contactSchema } from "@/lib/validation/contact";

describe("contactSchema", () => {
  it("accepts a complete contact request", () => {
    const result = contactSchema.safeParse({
      name: "Jordan Lee",
      email: "jordan@example.com",
      subject: "Data platform opportunity",
      message: "I would like to discuss a reliable analytics platform build.",
      company: "",
    });

    expect(result.success).toBe(true);
  });

  it("rejects invalid email and short messages", () => {
    const result = contactSchema.safeParse({
      name: "J",
      email: "not-an-email",
      subject: "Hi",
      message: "Too short",
      company: "",
    });

    expect(result.success).toBe(false);
    if (!result.success) {
      const fields = result.error.flatten().fieldErrors;
      expect(fields.email).toBeDefined();
      expect(fields.message).toBeDefined();
    }
  });
});
