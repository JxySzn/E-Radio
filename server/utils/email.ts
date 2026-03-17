import { Resend } from "resend";

const resend = new Resend(Deno.env.get("RESEND_API_KEY"));

export const sendEmail = async (to: string, subject: string, html: string) => {
  try {
    const { data, error } = await resend.emails.send({
      from: "e-radio <onboarding@resend.dev>", // Or your verified domain
      to: [to],
      subject,
      html,
    });

    if (error) {
      console.error("❌ Resend Error:", error);
      return { success: false, error };
    }

    return { success: true, data };
  } catch (err) {
    console.error("❌ Email Send Error:", err);
    return { success: false, error: err };
  }
};
