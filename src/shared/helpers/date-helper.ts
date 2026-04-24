import { DateTime } from "luxon";

export const getLocalTimeIso = (
  date: Date,
  timeZone = "America/Cancun"
): string => {
  return DateTime.fromJSDate(date).setZone(timeZone).toISO();
};

export const getLocalTimeMls = (
  date: Date,
  timeZone = "America/Cancun"
): number => {
  return DateTime.fromJSDate(date).setZone(timeZone).toMillis();
};

/**
 * Converts an ISO string to a JavaScript Date in the specified time zone.
 */
export const convertIsoToTimeZoneJsDate = (
  isoString: string,
  timeZone = "America/Cancun"
): Date => {
  return DateTime.fromISO(isoString) // Parse as UTC to prevent shifting issues
    .setZone(timeZone) // Convert to the target time zone
    .toJSDate(); // Return as a native JavaScript Date
};

/**
 * Converts an ISO string to another ISO string with a specified time zone.
 */
export const convertToIsoWithTimeZone = (
  isoString: string,
  timeZone = "America/Cancun"
): string => {
  return DateTime.fromISO(isoString) // Parse as UTC
    .setZone(timeZone) // Adjust to the correct time zone
    .toISO(); // Return as ISO string
};

/**
 * Formats an ISO string into a human-readable date (dd/MM/yyyy) in a specified time zone.
 */
export const formatIsoToDate = (
  isoString: string,
  timeZone = "America/Cancun"
): string => {
  return DateTime.fromISO(isoString) // Parse as UTC
    .setZone(timeZone) // Convert to the target time zone
    .toFormat("dd/MM/yyyy"); // Format the output
};
