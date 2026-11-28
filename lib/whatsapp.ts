export interface BookingRequestData {
  fullName: string;
  phone: string;
  serviceId: string;
  serviceName: string;
  preferredDate: string;
  preferredTime?: string;
  message?: string;
}

export interface WhatsAppResult {
  isConfigured: boolean;
  url: string | null;
  messageText: string;
  phoneNumber: string;
}

export function buildWhatsAppEnquiry(
  data: BookingRequestData,
  configuredNumber?: string
): WhatsAppResult {
  const number = (configuredNumber || process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "").trim();
  const cleanNumber = number.replace(/[^0-9]/g, "");

  const lines = [
    `✨ *Appointment Request — Bella Beauty Studio*`,
    ``,
    `*Client Name:* ${data.fullName.trim()}`,
    `*Phone:* ${data.phone.trim()}`,
    `*Service:* ${data.serviceName}`,
    `*Preferred Date:* ${data.preferredDate}`,
  ];

  if (data.preferredTime && data.preferredTime.trim()) {
    lines.push(`*Preferred Time:* ${data.preferredTime.trim()}`);
  }

  if (data.message && data.message.trim()) {
    lines.push(`*Notes / Message:* ${data.message.trim()}`);
  }

  lines.push(``);
  lines.push(`_Sent via Bella Beauty Studio online appointment request_`);

  const messageText = lines.join("\n");
  const encodedText = encodeURIComponent(messageText);

  if (!cleanNumber) {
    return {
      isConfigured: false,
      url: null,
      messageText,
      phoneNumber: "",
    };
  }

  return {
    isConfigured: true,
    url: `https://wa.me/${cleanNumber}?text=${encodedText}`,
    messageText,
    phoneNumber: cleanNumber,
  };
}
