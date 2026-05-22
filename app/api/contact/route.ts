import { NextResponse } from "next/server";

// 1. URL DE TU SCRIPT DE GOOGLE (Asegúrate de que sea la última de "Nueva implementación")
const googleSheetUrl = 'https://script.google.com/macros/s/AKfycbykaAL7_1ebsfJjlUcuflVrgWeAy2oZApyJSk_SA1IMl1E5Y0VSiymCWu63OPfuqQHM_g/exec';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const { name, email, phone, service, message, adults, children } = data;

    // --- A. CÁLCULO DE TOTAL Y REFERENCIA ---
    const total = (Number(adults || 0) * 250000) + (Number(children || 0) * 150000);
    const referenciaWompi = `SLM-${Date.now()}-${Math.floor(Math.random() * 100000)}` 

    // --- B. GUARDAR EN GOOGLE SHEETS (COMO PENDIENTE) ---
      // --- B. GUARDAR EN GOOGLE SHEETS (COMO PENDIENTE) ---
    try {
      await fetch(googleSheetUrl, {
        method: 'POST',
        // CAMBIO AQUÍ: text/plain evita bloqueos de seguridad de Google
        headers: { 'Content-Type': 'text/plain;charset=utf-8' }, 
        body: JSON.stringify({ 
          action: "crear",
          name, 
          email, 
          phone, 
          service, 
          message,
          adults,
          children,
          total, 
          status: "PENDIENTE", 
          referenciaWompi 
        }), 
      });
    } catch (e) { 
      console.error("Error enviando a Google Sheets:", e); 
    }


    // --- C. RESPUESTA PARA EL FRONTEND ---
    // Enviamos los datos necesarios para que el componente Contact abra Wompi
    return NextResponse.json({ 
      success: true, 
      referencia: referenciaWompi,
      totalEnCentavos: total * 100 
    }, { status: 200 });

  } catch (error: any) {
    console.error("Error en la API:", error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
