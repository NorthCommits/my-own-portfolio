"use server";

interface ContactPayload {
  name: string;
  email: string;
  message: string;
}

export async function sendContact(
  payload: ContactPayload
): Promise<{ ok: boolean; error?: string }> {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_EMAIL ?? "swapnil.bhatt17@outlook.com";

  if (!apiKey) {
    // No key — let the client fall back to mailto
    return { ok: false, error: "no_api_key" };
  }

  try {
    const { Resend } = await import("resend");
    const resend = new Resend(apiKey);

    const { error } = await resend.emails.send({
      from: "Portfolio Contact <onboarding@resend.dev>",
      to,
      replyTo: payload.email,
      subject: `Portfolio message from ${payload.name}`,
      text: `Name: ${payload.name}\nEmail: ${payload.email}\n\n${payload.message}`,
    });

    if (error) throw new Error(error.message);
    return { ok: true };
  } catch (err) {
    console.error("Resend error:", err);
    return {
      ok: false,
      error: err instanceof Error ? err.message : "Unknown error",
    };
  }
}
