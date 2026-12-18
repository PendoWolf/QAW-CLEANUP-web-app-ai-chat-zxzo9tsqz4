// Pendo Track Events. The Pendo agent, when it is installed on the page, adds a global `pendo`
// object and attaches the current visitor and account to every event automatically.

export type TrackEventProperties = Record<string, string | number | boolean>;

declare global {
  interface Window {
    pendo?: {
      track?: (eventName: string, properties?: TrackEventProperties) => void;
    };
  }
}

/**
 * Sends a Pendo Track Event. Does nothing when the Pendo agent isn't loaded, and never throws,
 * so tracking can't break the app.
 */
export function trackEvent(eventName: string, properties?: TrackEventProperties): void {
  try {
    window.pendo?.track?.(eventName, properties);
  } catch (e) {
    console.warn("Pendo track event failed", e);
  }
}

/** Whole days between a trip's start and end dates (ISO dates), or 0 when they can't be read. */
export function tripLengthDays(startDate: string, endDate: string): number {
  const days = (Date.parse(endDate) - Date.parse(startDate)) / 86_400_000;
  return Number.isFinite(days) ? Math.max(0, Math.round(days)) : 0;
}
