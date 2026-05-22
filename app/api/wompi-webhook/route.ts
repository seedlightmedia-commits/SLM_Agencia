import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

// GOOGLE SHEETS
const googleSheetUrl =
  "https://script.google.com/macros/s/AKfycbykaAL7_1ebsfJjlUcuflVrgWeAy2oZApyJSk_SA1IMl1E5Y0VSiymCWu63OPfuqQHM_g/exec";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // VALIDAR PAYLOAD
    if (!body?.data?.transaction) {
      return NextResponse.json(
        { error: "Payload inválido" },
        { status: 400 }
      );
    }

    const transaction = body.data.transaction;

    // SOLO APROBADOS
    if (transaction.status !== "APPROVED") {
      return NextResponse.json(
        { success: true, ignored: true },
        { status: 200 }
      );
    }

    // EMAIL CLIENTE
    const emailCliente =
      transaction.customer_email ||
      transaction.billing_data?.email;

    // REFERENCIA WOMPI
    const referencia = transaction.reference;

    // GENERAR ID ÚNICO
    const cotizacionId =
      "SLM-" +
      Math.random()
        .toString(36)
        .substring(2, 8)
        .toUpperCase();

    // GENERAR QR
    const qrUrl =
      `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${cotizacionId}`;

    // ACTUALIZAR GOOGLE SHEETS
    try {
      await fetch(googleSheetUrl, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain;charset=utf-8",
        },

        body: JSON.stringify({
          action: "aprobar",
          reference: referencia,
          cotizacionId,
        }),
      });
    } catch (e) {
      console.error(
        "Error actualizando Google Sheets:",
        e
      );
    }

    // CONFIGURAR EMAIL
    const transporter = nodemailer.createTransport({
      service: "gmail",

      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
    });

    // ENVIAR EMAIL
    await transporter.sendMail({
      from: `"Seed Light Media" <${process.env.EMAIL_USER}>`,

      to: emailCliente,

      subject: `¡Pago Confirmado! Referencia: ${referencia}`,

      html: `
        <div style="text-align:center; background:#000; color:#fff; padding:40px; font-family:sans-serif;">
          
          <h1 style="color:#ff0000;">
            ¡Gracias por tu pago!
          </h1>

          <p>
            Aquí tienes tu QR de acceso:
          </p>

          <div style="background:#fff; padding:20px; display:inline-block; border-radius:10px;">

            <img
              src="${qrUrl}"
              alt="QR"
              style="display:block; margin:auto;"
            />

            <p style="color:#000; font-weight:bold; margin-top:10px; font-size:20px;">
              ${cotizacionId}
            </p>

          </div>
        </div>
      `,
    });

    return NextResponse.json(
      { success: true },
      { status: 200 }
    );

  } catch (error: any) {

    console.error("Error Webhook:", error);

    return NextResponse.json(
      { error: "Error procesando webhook" },
      { status: 500 }
    );
  }
}