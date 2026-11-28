"use client";

import React, { useState } from "react";
import Image from "next/image";
import { servicesData } from "@/lib/services";
import { siteConfig } from "@/lib/site-config";
import { useBooking } from "@/context/BookingContext";
import { buildWhatsAppEnquiry, WhatsAppResult } from "@/lib/whatsapp";
import { Button } from "./ui/Button";
import { Badge } from "./ui/Badge";
import { CheckCircle2, AlertCircle, Sparkles, MessageCircle, Copy, Check, ArrowRight } from "lucide-react";

interface FormErrors {
  fullName?: string;
  phone?: string;
  serviceId?: string;
  preferredDate?: string;
}

export function BookingForm() {
  const { selectedServiceId, setSelectedServiceId } = useBooking();

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [preferredTime, setPreferredTime] = useState("");
  const [message, setMessage] = useState("");

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<Record<string, boolean>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submissionSuccess, setSubmissionSuccess] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoResult, setDemoResult] = useState<WhatsAppResult | null>(null);
  const [hasCopied, setHasCopied] = useState(false);

  const todayStr = new Date().toISOString().split("T")[0];
  const activeService = servicesData.find((s) => s.id === selectedServiceId) || servicesData[0];

  const validateField = (field: string, value: string): string | undefined => {
    switch (field) {
      case "fullName":
        if (!value.trim()) return "Full name is required.";
        if (value.trim().length < 2) return "Name must be at least 2 characters.";
        return undefined;
      case "phone":
        if (!value.trim()) return "Phone number is required for concierge confirmation.";
        const cleanDigits = value.replace(/[^0-9]/g, "");
        if (cleanDigits.length < 7 || cleanDigits.length > 15) {
          return "Please enter a valid phone number (7–15 digits).";
        }
        return undefined;
      case "serviceId":
        if (!value) return "Please choose a service.";
        return undefined;
      case "preferredDate":
        if (!value) return "Please select your appointment date.";
        const selected = new Date(value);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        if (selected < today) {
          return "Appointment date cannot be in the past.";
        }
        return undefined;
      default:
        return undefined;
    }
  };

  const handleBlur = (field: string) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    let val = "";
    if (field === "fullName") val = fullName;
    if (field === "phone") val = phone;
    if (field === "serviceId") val = selectedServiceId;
    if (field === "preferredDate") val = preferredDate;

    const error = validateField(field, val);
    setErrors((prev) => ({ ...prev, [field]: error }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const nameErr = validateField("fullName", fullName);
    const phoneErr = validateField("phone", phone);
    const serviceErr = validateField("serviceId", selectedServiceId);
    const dateErr = validateField("preferredDate", preferredDate);

    const newErrors: FormErrors = {
      fullName: nameErr,
      phone: phoneErr,
      serviceId: serviceErr,
      preferredDate: dateErr,
    };

    setErrors(newErrors);
    setTouched({
      fullName: true,
      phone: true,
      serviceId: true,
      preferredDate: true,
    });

    const hasError = Object.values(newErrors).some((err) => !!err);
    if (hasError) {
      if (nameErr) document.getElementById("fullName")?.focus();
      else if (phoneErr) document.getElementById("phone")?.focus();
      else if (serviceErr) document.getElementById("service-select")?.focus();
      else if (dateErr) document.getElementById("preferredDate")?.focus();
      return;
    }

    setIsSubmitting(true);

    const result = buildWhatsAppEnquiry({
      fullName,
      phone,
      serviceId: selectedServiceId,
      serviceName: activeService ? activeService.name : "Custom Treatment",
      preferredDate,
      preferredTime,
      message,
    });

    setTimeout(() => {
      setIsSubmitting(false);

      if (!result.isConfigured) {
        setDemoResult(result);
        setDemoModalOpen(true);
      } else if (result.url) {
        window.open(result.url, "_blank", "noopener,noreferrer");
        setSubmissionSuccess(true);
      }
    }, 400);
  };

  const copyMessageToClipboard = async () => {
    if (!demoResult) return;
    try {
      await navigator.clipboard.writeText(demoResult.messageText);
      setHasCopied(true);
      setTimeout(() => setHasCopied(false), 2000);
    } catch {
      // Fallback
    }
  };

  return (
    <section
      id="booking"
      aria-label="Appointment Request Form"
      className="py-20 sm:py-32 lg:py-40 bg-cream/75 backdrop-blur-[0.5px] border-b border-beige max-w-full overflow-hidden"
    >
      <div className="max-w-luxury mx-auto px-4 sm:px-8 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          
          {/* Left Column: Atelier Reservation Ticket */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="w-8 h-[1px] bg-rose-dark" />
                <span className="text-xs uppercase tracking-[0.3em] font-sans text-taupe-dark">
                  CONCIERGE & RESERVATIONS
                </span>
              </div>

              <h2 className="font-serif text-3xl sm:text-5xl md:text-6xl text-espresso font-normal leading-[1.08] tracking-tight">
                Your Bella moment starts here.
              </h2>

              <p className="mt-6 text-base sm:text-lg text-espresso/80 font-sans leading-relaxed">
                Ready for a little self-care? Tell us what you&apos;d like and request your appointment.
              </p>

              {/* Curated Reservation Summary Card */}
              <div className="mt-8 marble-slab border border-beige-dark/80 p-6 sm:p-7 rounded-[1px] shadow-xs">
                <div className="flex items-center justify-between pb-4 border-b border-beige text-xs font-mono text-rose-dark">
                  <span>ATELIER DOSSIER</span>
                  <span>JUMEIRAH • DUBAI</span>
                </div>

                <div className="py-4 space-y-3 text-xs font-sans">
                  <div className="flex justify-between">
                    <span className="text-taupe-dark uppercase tracking-wider">Current Selection:</span>
                    <span className="font-serif text-sm text-espresso font-medium">{activeService.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-taupe-dark uppercase tracking-wider">Estimated Time:</span>
                    <span className="text-espresso">{activeService.duration}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-taupe-dark uppercase tracking-wider">Starting Rate:</span>
                    <span className="font-serif text-sm text-espresso">From AED {activeService.priceFromAED}</span>
                  </div>
                </div>

                <div className="pt-4 border-t border-beige flex items-center gap-2 text-[11px] text-taupe-dark">
                  <Sparkles className="w-3.5 h-3.5 text-rose-dark shrink-0" />
                  <span>No payment required today. Direct concierge confirmation.</span>
                </div>
              </div>

              {/* Mood Visual */}
              <div className="mt-8 relative aspect-[16/9] w-full overflow-hidden rounded-[1px] bg-beige border border-beige-dark hidden sm:block">
                <Image
                  src="/images/booking-mood.jpg"
                  alt="Aesthetic spa accessories and serene salon atmosphere"
                  fill
                  sizes="480px"
                  className="object-cover"
                />
              </div>
            </div>
          </div>

          {/* Right Column: High-Fashion Form Container */}
          <div className="lg:col-span-7 bg-ivory border border-beige-dark/90 p-5 sm:p-12 rounded-[1px] shadow-sm max-w-full">
            {submissionSuccess ? (
              <div
                role="status"
                aria-live="polite"
                className="text-center py-12 flex flex-col items-center"
              >
                <div className="w-16 h-16 rounded-full bg-cream text-espresso flex items-center justify-center mb-6 border border-beige">
                  <CheckCircle2 className="w-8 h-8 text-rose-dark" />
                </div>
                <h3 className="font-serif text-3xl sm:text-4xl text-espresso font-normal">
                  Appointment Requested
                </h3>
                <p className="mt-4 text-espresso/80 font-sans max-w-md text-sm sm:text-base leading-relaxed">
                  Your WhatsApp message has been prepared. Our salon concierge will review schedule availability and confirm your final booking time directly with you.
                </p>
                <Button
                  variant="secondary"
                  size="md"
                  className="mt-8 tracking-widest"
                  onClick={() => setSubmissionSuccess(false)}
                >
                  Submit Another Request
                </Button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                
                {/* Full Name */}
                <div>
                  <label
                    htmlFor="fullName"
                    className="block text-xs font-sans uppercase tracking-[0.2em] text-espresso font-medium mb-2"
                  >
                    Guest Full Name <span className="text-rose-dark">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    onBlur={() => handleBlur("fullName")}
                    aria-invalid={touched.fullName && !!errors.fullName}
                    aria-describedby={errors.fullName ? "fullName-error" : undefined}
                    placeholder="e.g. Layla Al-Mansoor"
                    className={`w-full px-4 py-3.5 bg-cream/30 border rounded-[1px] text-sm text-espresso font-sans placeholder:text-taupe focus:bg-ivory focus:outline-2 focus:outline-espresso transition-colors ${
                      touched.fullName && errors.fullName
                        ? "border-rose-dark bg-rose/5"
                        : "border-beige-dark hover:border-taupe"
                    }`}
                  />
                  {touched.fullName && errors.fullName && (
                    <p id="fullName-error" className="mt-1.5 text-xs text-rose-dark flex items-center gap-1 font-sans">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.fullName}</span>
                    </p>
                  )}
                </div>

                {/* Phone Number */}
                <div>
                  <label
                    htmlFor="phone"
                    className="block text-xs font-sans uppercase tracking-[0.2em] text-espresso font-medium mb-2"
                  >
                    Phone / WhatsApp Concierge <span className="text-rose-dark">*</span>
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onBlur={() => handleBlur("phone")}
                    aria-invalid={touched.phone && !!errors.phone}
                    aria-describedby={errors.phone ? "phone-error" : undefined}
                    placeholder="e.g. +971 50 123 4567"
                    className={`w-full px-4 py-3.5 bg-cream/30 border rounded-[1px] text-sm text-espresso font-sans placeholder:text-taupe focus:bg-ivory focus:outline-2 focus:outline-espresso transition-colors ${
                      touched.phone && errors.phone
                        ? "border-rose-dark bg-rose/5"
                        : "border-beige-dark hover:border-taupe"
                    }`}
                  />
                  {touched.phone && errors.phone && (
                    <p id="phone-error" className="mt-1.5 text-xs text-rose-dark flex items-center gap-1 font-sans">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.phone}</span>
                    </p>
                  )}
                </div>

                {/* Service Selection */}
                <div>
                  <label
                    htmlFor="service-select"
                    className="block text-xs font-sans uppercase tracking-[0.2em] text-espresso font-medium mb-2"
                  >
                    Curated Ritual / Service <span className="text-rose-dark">*</span>
                  </label>
                  <select
                    id="service-select"
                    name="serviceId"
                    required
                    value={selectedServiceId}
                    onChange={(e) => setSelectedServiceId(e.target.value)}
                    onBlur={() => handleBlur("serviceId")}
                    aria-invalid={touched.serviceId && !!errors.serviceId}
                    aria-describedby={errors.serviceId ? "serviceId-error" : undefined}
                    className={`w-full px-4 py-3.5 bg-cream/30 border rounded-[1px] text-sm text-espresso font-sans focus:bg-ivory focus:outline-2 focus:outline-espresso transition-colors cursor-pointer ${
                      touched.serviceId && errors.serviceId
                        ? "border-rose-dark bg-rose/5"
                        : "border-beige-dark hover:border-taupe"
                    }`}
                  >
                    {servicesData.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.name} — from AED {s.priceFromAED} ({s.duration})
                      </option>
                    ))}
                  </select>
                  {touched.serviceId && errors.serviceId && (
                    <p id="serviceId-error" className="mt-1.5 text-xs text-rose-dark flex items-center gap-1 font-sans">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      <span>{errors.serviceId}</span>
                    </p>
                  )}
                </div>

                {/* Date and Time */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label
                      htmlFor="preferredDate"
                      className="block text-xs font-sans uppercase tracking-[0.2em] text-espresso font-medium mb-2"
                    >
                      Preferred Date <span className="text-rose-dark">*</span>
                    </label>
                    <input
                      type="date"
                      id="preferredDate"
                      name="preferredDate"
                      min={todayStr}
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      onBlur={() => handleBlur("preferredDate")}
                      aria-invalid={touched.preferredDate && !!errors.preferredDate}
                      aria-describedby={errors.preferredDate ? "preferredDate-error" : undefined}
                      className={`w-full px-4 py-3.5 bg-cream/30 border rounded-[1px] text-sm text-espresso font-sans focus:bg-ivory focus:outline-2 focus:outline-espresso transition-colors cursor-pointer ${
                        touched.preferredDate && errors.preferredDate
                          ? "border-rose-dark bg-rose/5"
                          : "border-beige-dark hover:border-taupe"
                      }`}
                    />
                    {touched.preferredDate && errors.preferredDate && (
                      <p id="preferredDate-error" className="mt-1.5 text-xs text-rose-dark flex items-center gap-1 font-sans">
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                        <span>{errors.preferredDate}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="preferredTime"
                      className="block text-xs font-sans uppercase tracking-[0.2em] text-espresso font-medium mb-2"
                    >
                      Preferred Time <span className="text-taupe-dark text-[10px] font-normal">(Optional)</span>
                    </label>
                    <input
                      type="text"
                      id="preferredTime"
                      name="preferredTime"
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      placeholder="e.g. 2:00 PM / Afternoon"
                      className="w-full px-4 py-3.5 bg-cream/30 border border-beige-dark hover:border-taupe rounded-[1px] text-sm text-espresso font-sans placeholder:text-taupe focus:bg-ivory focus:outline-2 focus:outline-espresso transition-colors"
                    />
                  </div>
                </div>

                {/* Additional Message */}
                <div>
                  <label
                    htmlFor="message"
                    className="block text-xs font-sans uppercase tracking-[0.2em] text-espresso font-medium mb-2"
                  >
                    Atelier Notes & Requests <span className="text-taupe-dark text-[10px] font-normal">(Optional)</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={3}
                    maxLength={500}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Skin sensitivities, preferred stylist, or special event details..."
                    className="w-full px-4 py-3.5 bg-cream/30 border border-beige-dark hover:border-taupe rounded-[1px] text-sm text-espresso font-sans placeholder:text-taupe focus:bg-ivory focus:outline-2 focus:outline-espresso transition-colors resize-none"
                  />
                  <span className="text-[10px] text-taupe-dark font-sans block text-right mt-1">
                    {message.length} / 500 characters
                  </span>
                </div>

                {/* Submit Action */}
                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={isSubmitting}
                    className="w-full tracking-[0.25em]"
                  >
                    {isSubmitting ? "PREPARING DOSSIER..." : "REQUEST AN APPOINTMENT"}
                  </Button>
                </div>

                <p className="text-[11px] text-taupe-dark text-center leading-relaxed">
                  No payment required today. Direct confirmation from the salon concierge.
                </p>
              </form>
            )}
          </div>

        </div>
      </div>

      {/* Demo Mode Notice Modal */}
      {demoModalOpen && demoResult && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="demo-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso/80 backdrop-blur-xs p-4 sm:p-6"
        >
          <div className="bg-ivory border border-beige-dark rounded-[1px] max-w-lg w-full p-6 sm:p-8 shadow-2xl animate-in fade-in duration-200">
            <div className="flex items-center justify-between pb-4 border-b border-beige">
              <div className="flex items-center gap-2.5">
                <div className="w-8 h-8 rounded-full bg-cream text-espresso flex items-center justify-center border border-beige">
                  <MessageCircle className="w-4 h-4 text-rose-dark" />
                </div>
                <div>
                  <h3 id="demo-modal-title" className="font-serif text-xl sm:text-2xl text-espresso font-normal">
                    WhatsApp Enquiry Preview
                  </h3>
                  <Badge variant="demo" className="mt-0.5">
                    Demo Mode Active
                  </Badge>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs sm:text-sm text-espresso/80 font-sans leading-relaxed">
              {siteConfig.disclaimers.demoMode}
            </p>

            <div className="mt-4">
              <span className="text-[10px] font-sans uppercase tracking-widest text-taupe-dark block mb-1">
                Generated Message Payload:
              </span>
              <pre className="bg-cream/60 border border-beige p-3.5 rounded-[1px] text-xs text-espresso font-mono whitespace-pre-wrap leading-relaxed max-h-48 overflow-y-auto">
                {demoResult.messageText}
              </pre>
            </div>

            <div className="mt-6 flex flex-col sm:flex-row gap-3 items-center justify-end">
              <button
                type="button"
                onClick={copyMessageToClipboard}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-1.5 px-4 py-2.5 border border-beige-dark text-xs uppercase font-sans font-medium text-espresso hover:bg-cream transition-colors rounded-[1px] cursor-pointer"
              >
                {hasCopied ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-rose-dark" />
                    <span>Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5 text-taupe" />
                    <span>Copy Text</span>
                  </>
                )}
              </button>
              <Button
                variant="primary"
                size="sm"
                className="w-full sm:w-auto tracking-widest"
                onClick={() => {
                  setDemoModalOpen(false);
                  setSubmissionSuccess(true);
                }}
              >
                Close & Complete Demo
              </Button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
