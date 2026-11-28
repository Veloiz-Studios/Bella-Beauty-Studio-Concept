"use client";

import React, { createContext, useContext, useState, useCallback, ReactNode } from "react";
import { servicesData } from "@/lib/services";

interface BookingContextType {
  selectedServiceId: string;
  setSelectedServiceId: (id: string) => void;
  selectServiceAndScroll: (id: string) => void;
}

const BookingContext = createContext<BookingContextType | undefined>(undefined);

export function BookingProvider({ children }: { children: ReactNode }) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    servicesData[0]?.id || ""
  );

  const selectServiceAndScroll = useCallback((id: string) => {
    setSelectedServiceId(id);
    const bookingSection = document.getElementById("booking");
    if (bookingSection) {
      bookingSection.scrollIntoView({ behavior: "smooth" });
      // Set focus to the service select element for accessibility after a short delay
      setTimeout(() => {
        const selectEl = document.getElementById("service-select");
        if (selectEl) {
          selectEl.focus();
        }
      }, 600);
    }
  }, []);

  return (
    <BookingContext.Provider
      value={{
        selectedServiceId,
        setSelectedServiceId,
        selectServiceAndScroll,
      }}
    >
      {children}
    </BookingContext.Provider>
  );
}

export function useBooking() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error("useBooking must be used within a BookingProvider");
  }
  return context;
}
