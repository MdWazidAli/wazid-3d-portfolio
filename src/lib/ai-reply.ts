import { PERSONAL_INFO } from "./portfolio-data";

export interface GenerateDraftInput {
  visitorName: string;
  visitorEmail: string;
  subject: string;
  message: string;
}

export async function generateAIReplyDraft(
  input: GenerateDraftInput
): Promise<{ draft: string; provider: "gemini" | "template" }> {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (apiKey) {
    const prompt = `You are writing an email reply on behalf of ${PERSONAL_INFO.name}, a ${PERSONAL_INFO.role} based in ${PERSONAL_INFO.location}.
Key background of MD Wazid Ali:
- B.Tech CSE 2025 Graduate (BIT, MAKAUT, 75%)
- AWS Certified Cloud Practitioner & Java Programming Certified
- Skills: Java, Spring Boot, Spring AI, React, Next.js, Tailwind CSS, PostgreSQL, MySQL, AWS, Vercel
- 9K+ LinkedIn Tech Community
- Contact: ${PERSONAL_INFO.email} | WhatsApp: ${PERSONAL_INFO.phone}

Visitor Details:
- Name: ${input.visitorName}
- Email: ${input.visitorEmail}
- Subject: ${input.subject}
- Message: ${input.message}

Write a polite, warm, concise, and professional email reply directly addressed to ${input.visitorName}.
Rules:
- Keep it between 80 and 150 words.
- Reference the specific topic they asked about in their message.
- Offer a quick call, WhatsApp chat (${PERSONAL_INFO.phone}), or LinkedIn follow-up if relevant.
- End with a clean signature from MD Wazid Ali.
- Output ONLY the email body (no subject line, no markdown code fences).`;

    const models = ["gemini-3.5-flash-lite", "gemini-flash-latest"];

    for (const model of models) {
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${encodeURIComponent(apiKey)}`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              contents: [{ parts: [{ text: prompt }] }],
              generationConfig: {
                temperature: 0.65,
                maxOutputTokens: 450,
              },
            }),
          }
        );

        if (res.ok) {
          const data = (await res.json()) as {
            candidates?: { content?: { parts?: { text?: string }[] } }[];
          };
          const text = data.candidates?.[0]?.content?.parts
            ?.map((p) => p.text ?? "")
            .join("")
            .trim();
          if (text) {
            return { draft: text, provider: "gemini" };
          }
        }
      } catch (err) {
        console.error(`Gemini ${model} draft generation failed:`, err);
      }
    }
  }

  const fallbackDraft = `Hi ${input.visitorName},

Thank you for reaching out through my portfolio regarding "${input.subject}". I truly appreciate you taking the time to connect!

I have reviewed your message and would be happy to discuss this further—whether it involves full-stack engineering with Java, Spring Boot, React/Next.js, cloud deployment, or potential collaboration opportunities.

Please feel free to reply directly to this email or reach out on WhatsApp at ${PERSONAL_INFO.phone} so we can schedule a quick conversation at your convenience.

Best regards,
${PERSONAL_INFO.name}
${PERSONAL_INFO.role}
LinkedIn: ${PERSONAL_INFO.linkedinUrl}
GitHub: ${PERSONAL_INFO.githubUrl}`;

  return { draft: fallbackDraft, provider: "template" };
}
