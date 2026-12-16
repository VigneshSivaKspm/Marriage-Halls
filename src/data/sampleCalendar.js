/**
 * Sample Fictional Availability Calendar Dataset
 * Strictly 30 numbered demonstration days with illustrative statuses.
 */

export const CALENDAR_DISCLOSURE =
  'This calendar uses fictional numbered days and illustrative statuses. It does not display actual venue availability, existing reservations or confirmed bookings.';

export const CALENDAR_TAMIL_NOTICE =
  'இது மாதிரி காலண்டர் மட்டுமே. உண்மையான திருமண மண்டப முன்பதிவு நிலையை இது காட்டவில்லை.';

export const CALENDAR_STATUS_META = {
  open: {
    key: 'open',
    label: 'Sample Open Scenario',
    shortBadge: 'Sample Open',
    explanation: (day, hallName) =>
      `Sample Day ${day} illustrates how an open date might be presented for ${hallName}. It does not indicate actual marriage hall availability.`,
  },
  enquiry: {
    key: 'enquiry',
    label: 'Sample Enquiry Scenario',
    shortBadge: 'Sample Enquiry',
    explanation: (day, hallName) =>
      `Sample Day ${day} illustrates how an open enquiry scenario might be presented for ${hallName}. It does not represent a live hold or active negotiation.`,
  },
  reserved: {
    key: 'reserved',
    label: 'Sample Reserved Scenario',
    shortBadge: 'Sample Reserved',
    explanation: (day, hallName) =>
      `Sample Day ${day} illustrates how a reserved status might appear on a venue demonstration calendar for ${hallName}. No actual booking exists.`,
  },
};

const OPEN_DAYS = new Set([2, 4, 6, 9, 11, 14, 17, 19, 22, 25, 28, 30]);
const ENQUIRY_DAYS = new Set([1, 5, 8, 12, 15, 18, 23, 27]);
const RESERVED_DAYS = new Set([3, 7, 10, 13, 16, 20, 21, 24, 26, 29]);

export const SAMPLE_CALENDAR_DAYS = Array.from({ length: 30 }, (_, index) => {
  const dayNumber = index + 1;
  let status = 'open';
  if (ENQUIRY_DAYS.has(dayNumber)) status = 'enquiry';
  else if (RESERVED_DAYS.has(dayNumber)) status = 'reserved';
  else if (OPEN_DAYS.has(dayNumber)) status = 'open';

  return {
    day: dayNumber,
    status,
    statusLabel: CALENDAR_STATUS_META[status].label,
    shortBadge: CALENDAR_STATUS_META[status].shortBadge,
  };
});
