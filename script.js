function sendWhatsApp() {
  const name = document.getElementById("name").value;
  const phone = document.getElementById("phone").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const people = document.getElementById("people").value;
  const notes = document.getElementById("notes").value;

  if (!name || !phone || !date || !time || !people) {
    alert("Por favor complete todos los campos obligatorios.");
    return;
  }

  // WhatsApp del restaurante Bravío
  const restaurantPhone = "5492915054037";

  const message = `🍽 *Reserva - Bravío Marisquería*

👤 Nombre: ${name}
📞 Teléfono: ${phone}
📅 Fecha: ${date}
⏰ Horario: ${time}
👥 Personas: ${people}
📝 Observaciones: ${notes || "—"}

Gracias.`;

  const url = `https://wa.me/${restaurantPhone}?text=${encodeURIComponent(message)}`;
  window.open(url, "_blank");
}

// Genera QR automático del link de la página
window.onload = function () {
  const pageUrl = window.location.href;
  const qrImg = document.getElementById("qr");
  const qrApi = `https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=${encodeURIComponent(pageUrl)}`;
  qrImg.src = qrApi;
};
