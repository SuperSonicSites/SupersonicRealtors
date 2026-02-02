export const LISTING_STATUS_ORDER = [
  "new_request",
  "processing",
  "live",
  "report_ready",
  "completed",
] as const;

export const LISTING_STATUS_LABELS: Record<(typeof LISTING_STATUS_ORDER)[number], string> = {
  new_request: "New Request",
  processing: "Processing",
  live: "Live",
  report_ready: "Report Ready",
  completed: "Completed",
};
