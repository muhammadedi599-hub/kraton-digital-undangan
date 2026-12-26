import type { WeddingEvent } from "@/types/invitation";

function formatUtcStamp(date: Date): string {
  return date
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}Z$/, "Z");
}

export function buildGoogleCalendarUrl(
  event: WeddingEvent,
  coupleTitle: string
): string {
  const start = new Date(event.dateIso);
  const end = new Date(start.getTime() + 2.5 * 60 * 60 * 1000);
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: `${event.name} ${coupleTitle}`,
    dates: `${formatUtcStamp(start)}/${formatUtcStamp(end)}`,
    details: `${event.javaneseTitle}. ${event.philosophyNote}`,
    location: `${event.venueName}, ${event.address}`,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export function downloadIcsFile(
  event: WeddingEvent,
  coupleTitle: string
): void {
  const start = new Date(event.dateIso);
  const end = new Date(start.getTime() + 2.5 * 60 * 60 * 1000);
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Kraton Digital//Undangan Adat Jawa//ID",
    "BEGIN:VEVENT",
    `UID:${event.id}@kratondigital.local`,
    `DTSTAMP:${formatUtcStamp(new Date())}`,
    `DTSTART:${formatUtcStamp(start)}`,
    `DTEND:${formatUtcStamp(end)}`,
    `SUMMARY:${event.name} ${coupleTitle}`,
    `DESCRIPTION:${event.javaneseTitle}. ${event.philosophyNote}`,
    `LOCATION:${event.venueName}, ${event.address}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `${event.id}-${coupleTitle.toLowerCase().replace(/\s+/g, "-")}.ics`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
