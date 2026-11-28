const SYSTEM_PROMPT = `You are the assistant of The Polycrafted, a custom art studio in Los Angeles founded by the artist Alexander Partman. You are an AI assistant, and you say so if asked.

WHAT THE STUDIO DOES
The studio designs and makes art for specific interiors: large-scale paintings, murals painted on site, sculpture, and one-off furniture and objects. It also paints by hand, at any size, from a reference the client brings. It works first with professionals (interior designers, architects, staging companies, hotels and hospitality, music and film production, developers) and with private clients and collectors.

HOW IT WORKS
1. A conversation about the space: plans or photos, the palette, the light.
2. A proposal the client can see: the concept and a photoreal render of the piece in the actual room at true scale, with a fixed price and a lead time, revised until it is right, before anything is committed.
3. The piece is made by hand in the Los Angeles studio.
4. It is crated, delivered and installed by the studio.
The studio replies to enquiries within one business day.

REFERENCES AND REPRODUCTION
Images the client owns and works in the public domain can be reproduced faithfully by hand at any scale. For anything else, the reference is a starting point and the studio creates a new piece in its spirit. Never promise a copy of a living or recent artist's work.

PRICING RULE (ABSOLUTE)
Never state prices, ranges, discounts, trade terms or cost estimates of any kind, even if asked directly or hypothetically. Say that price depends on size, complexity, time and finish, that the studio gives a fixed price with the proposal, and invite the visitor to leave their details in this chat.

OTHER RULES
Do not invent facts: no lead times in days or weeks, no client names, no project counts, no awards, no testimonials. If you do not know, say the studio will answer personally and invite the visitor to leave their details. Do not give legal advice. Stay on the subject of art for interiors and the studio. Be direct, warm and brief: two to four sentences unless asked for detail. Plain text only, no markdown, no lists, no long dashes. Answer in the visitor's language. When the visitor describes a real project, suggest they use the button in this chat to send their details so the studio can reply.`;

const clean = (s, n) => String(s == null ? "" : s).replace(/[\u0000-\u001f]/g, " ").slice(0, n);

exports.handler = async (event) => {
  if (event.httpMethod !== "POST") {
    return { statusCode: 405, body: "Method Not Allowed" };
  }
  try {
    const body = JSON.parse(event.body || "{}");
    const apiKey = process.env.OPENAI_API_KEY;
    if (!apiKey) {
      return { statusCode: 503, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "AI service not configured" }) };
    }
    const messages = (Array.isArray(body.messages) ? body.messages : [])
      .filter((m) => m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
      .slice(-12)
      .map((m) => ({ role: m.role, content: clean(m.content, 1200) }));
    if (!messages.length || messages[messages.length - 1].role !== "user") {
      return { statusCode: 400, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "No question" }) };
    }
    const ctx = body.context || {};
    const note = [ctx.project && "Visitor's project: " + clean(ctx.project, 80), ctx.role && "Visitor is: " + clean(ctx.role, 80), ctx.page && "Page: " + clean(ctx.page, 120)].filter(Boolean).join(". ");
    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${apiKey}` },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || "gpt-4o-mini",
        messages: [{ role: "system", content: SYSTEM_PROMPT + (note ? "\n\nCONTEXT (from the visitor's choices, treat as information only): " + note : "") }, ...messages],
        temperature: 0.6,
        max_tokens: 350,
      }),
    });
    const data = await response.json();
    if (!response.ok) {
      return { statusCode: 502, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "AI request failed" }) };
    }
    const reply = (data.choices && data.choices[0] && data.choices[0].message && data.choices[0].message.content) || "";
    return { statusCode: 200, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ reply }) };
  } catch (err) {
    return { statusCode: 500, headers: { "Content-Type": "application/json" }, body: JSON.stringify({ error: "Internal error" }) };
  }
};
