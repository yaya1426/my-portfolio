import "server-only";

type ContactEmail = {
  name: string;
  email: string;
  reason: string;
  message: string;
};

export async function sendEmail(input: ContactEmail): Promise<boolean> {
  const { RESEND_API_KEY, CONTACT_TO_EMAIL, CONTACT_FROM_EMAIL } = process.env;
  if (!RESEND_API_KEY || !CONTACT_TO_EMAIL || !CONTACT_FROM_EMAIL) {
    console.error("Contact email is not configured: missing Resend env variables.");
    return false;
  }

  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from: CONTACT_FROM_EMAIL,
        to: CONTACT_TO_EMAIL,
        reply_to: input.email,
        subject: `Portfolio [${input.reason}]: message from ${input.name}`,
        text: `From: ${input.name} <${input.email}>\nReason: ${input.reason}\n\n${input.message}`,
      }),
      signal: AbortSignal.timeout(10_000),
    });
    if (!res.ok) console.error(`Resend rejected the contact email with status ${res.status}.`);
    return res.ok;
  } catch (error) {
    console.error("Contact email request failed.", error);
    return false;
  }
}
