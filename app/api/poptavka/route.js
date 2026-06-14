import { NextResponse } from "next/server";
import { company } from "@/lib/config";

export async function POST(req) {
  try {
    const data = await req.json();

    // Anti-spam: honeypot pole musí zůstat prázdné
    if (data.company) {
      return NextResponse.json({ ok: true });
    }

    // Povinná pole
    if (!data.name || !data.phone || !data.email || !data.gdpr) {
      return NextResponse.json(
        { error: "Chybí povinné údaje." },
        { status: 400 }
      );
    }

    const subject = `Nová poptávka: ${data.type || "lešení"} – ${data.name}`;
    const text = [
      `Jméno / firma: ${data.name}`,
      `Telefon: ${data.phone}`,
      `E-mail: ${data.email}`,
      `Typ zakázky: ${data.type || "-"}`,
      `Plocha (m²): ${data.area || "-"}`,
      `Lokalita: ${data.location || "-"}`,
      `Termín / délka: ${data.term || "-"}`,
      `Zpráva: ${data.note || "-"}`,
    ].join("\n");

    const apiKey = process.env.RESEND_API_KEY;
    const to = process.env.INQUIRY_TO || company.email;
    const from = process.env.INQUIRY_FROM || "poptavka@leseni-vlasak.cz";

    // Pokud není nastaven RESEND_API_KEY, poptávku jen zalogujeme
    // (web funguje hned po nasazení; e-maily zapneš přidáním klíče).
    if (!apiKey) {
      console.log("[POPTÁVKA] (e-mail neodeslán – chybí RESEND_API_KEY)\n" + text);
      return NextResponse.json({ ok: true });
    }

    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to,
        reply_to: data.email,
        subject,
        text,
      }),
    });

    if (!res.ok) {
      const detail = await res.text();
      console.error("Resend error:", detail);
      return NextResponse.json(
        { error: "E-mail se nepodařilo odeslat." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error(e);
    return NextResponse.json({ error: "Neočekávaná chyba." }, { status: 500 });
  }
}
