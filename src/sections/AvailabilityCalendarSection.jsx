import { useState } from 'react';
import { CalendarDays, CheckCircle2, Clock, Lock } from 'lucide-react';
import { MARRIAGE_HALLS } from '../data/marriageHalls';
import {
  CALENDAR_DISCLOSURE,
  CALENDAR_STATUS_META,
  CALENDAR_TAMIL_NOTICE,
  SAMPLE_CALENDAR_DAYS,
} from '../data/sampleCalendar';
import SectionHeading from '../components/SectionHeading';
import DemoNotice from '../components/DemoNotice';

const STATUS_STYLE = {
  open: {
    pill: 'bg-[#E5EDE5] text-[#29493E] border-[#45675B]/35',
    activeRing: 'ring-2 ring-[#29493E] bg-[#29493E] text-[#FBF8F1]',
    dot: 'bg-[#45675B]',
    Icon: CheckCircle2,
  },
  enquiry: {
    pill: 'bg-[#E8D8B7]/65 text-[#51212D] border-[#B18A4E]/50',
    activeRing: 'ring-2 ring-[#85622F] bg-[#85622F] text-[#FBF8F1]',
    dot: 'bg-[#B18A4E]',
    Icon: Clock,
  },
  reserved: {
    pill: 'bg-[#F5E5E4] text-[#762C3B] border-[#955A64]/45',
    activeRing: 'ring-2 ring-[#762C3B] bg-[#762C3B] text-[#FBF8F1]',
    dot: 'bg-[#762C3B]',
    Icon: Lock,
  },
};

export function AvailabilityCalendarSection() {
  const [selectedHallId, setSelectedHallId] = useState(MARRIAGE_HALLS[0].id);
  const [selectedDay, setSelectedDay] = useState(14);

  const selectedHall =
    MARRIAGE_HALLS.find((h) => h.id === selectedHallId) || MARRIAGE_HALLS[0];
  const dayRecord =
    SAMPLE_CALENDAR_DAYS.find((d) => d.day === selectedDay) || SAMPLE_CALENDAR_DAYS[13];
  const statusMeta = CALENDAR_STATUS_META[dayRecord.status];

  return (
    <section
      id="sample-calendar"
      className="bg-[#F4EBDE] leo-section-pad border-t border-[#E2D9CC]"
    >
      <div className="leo-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <SectionHeading
            eyebrow="VENUE CALENDAR / DEMONSTRATION ONLY"
            title="Imagine Your Special Day."
            tamilText={CALENDAR_TAMIL_NOTICE}
            description="Explore a sample numbered-day demonstration calendar illustrating how availability statuses might appear. No real calendar dates or live venue bookings exist."
          />
          <p className="font-editorial text-2xl sm:text-3xl text-[#762C3B] shrink-0" data-aos="fade-up">
            Explore a Sample Celebration Calendar
          </p>
        </div>

        <div
          className="bg-[#FBF8F1] rounded-[10px] border border-[#B18A4E]/45 shadow-md p-5 sm:p-8"
          data-aos="fade-up"
        >
          {/* Hall Selector + Legend */}
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-5 pb-6 border-b border-[#E2D9CC]">
            <div>
              <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold mb-2">
                Select Fictional Venue Concept (Shared Illustrative Dataset)
              </p>
              <div className="flex flex-wrap gap-2">
                {MARRIAGE_HALLS.map((hall) => (
                  <button
                    key={hall.id}
                    type="button"
                    aria-pressed={selectedHallId === hall.id}
                    onClick={() => setSelectedHallId(hall.id)}
                    className={`min-h-[40px] px-3.5 py-2 rounded-[4px] text-xs sm:text-sm font-medium border transition-colors cursor-pointer ${
                      selectedHallId === hall.id
                        ? 'bg-[#762C3B] text-[#FBF8F1] border-[#762C3B]'
                        : 'bg-[#FFFFFF] text-[#381720] border-[#E2D9CC] hover:border-[#B18A4E]'
                    }`}
                  >
                    {hall.shortName}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex flex-wrap gap-3 text-xs">
              {Object.values(CALENDAR_STATUS_META).map((meta) => {
                const st = STATUS_STYLE[meta.key];
                const Icon = st.Icon;
                return (
                  <div
                    key={meta.key}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-[4px] border font-medium ${st.pill}`}
                  >
                    <Icon className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{meta.label}</span>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6 items-start">
            {/* 30-Day Grid */}
            <div className="lg:col-span-8">
              <div className="flex items-center justify-between mb-4">
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#381720] inline-flex items-center gap-2.5">
                  <CalendarDays className="w-5 h-5 text-[#762C3B]" aria-hidden="true" />
                  <span>Illustrative Month — 30 Days</span>
                </h3>
                <span className="text-xs text-[#71645D]">
                  No real month or booking records
                </span>
              </div>

              <div className="grid grid-cols-3 sm:grid-cols-5 md:grid-cols-6 gap-2.5">
                {SAMPLE_CALENDAR_DAYS.map((item) => {
                  const st = STATUS_STYLE[item.status];
                  const isSelected = selectedDay === item.day;
                  const Icon = st.Icon;
                  return (
                    <button
                      key={item.day}
                      type="button"
                      aria-pressed={isSelected}
                      aria-label={`Sample Day ${item.day}: ${item.statusLabel}`}
                      onClick={() => setSelectedDay(item.day)}
                      className={`min-h-[68px] p-2.5 rounded-[6px] border text-left transition-all cursor-pointer flex flex-col justify-between ${
                        isSelected ? st.activeRing : `${st.pill} hover:border-[#381720]/40`
                      }`}
                    >
                      <div className="flex items-center justify-between w-full">
                        <span className="font-display text-lg font-semibold leading-none">
                          {item.day}
                        </span>
                        <Icon className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                      </div>
                      <span className="text-[10.5px] font-medium leading-tight mt-1">
                        {item.shortBadge}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Sample Day Explanation Panel */}
            <div
              className="lg:col-span-4 bg-[#FFFFFF] rounded-[8px] border border-[#E2D9CC] p-6 space-y-4"
              aria-live="polite"
            >
              <p className="font-body text-xs uppercase tracking-[0.16em] text-[#85622F] font-semibold">
                Selected Demonstration Day
              </p>
              <div className="pb-4 border-b border-[#E2D9CC]">
                <p className="font-display text-3xl font-semibold text-[#381720]">
                  Sample Day {dayRecord.day}
                </p>
                <p className="text-sm font-semibold text-[#762C3B] mt-1">
                  {statusMeta.label}
                </p>
                <p className="text-xs text-[#71645D] mt-1">
                  Selected Venue Concept: {selectedHall.name}
                </p>
              </div>
              <p className="text-sm text-[#392F2B] leading-relaxed">
                {statusMeta.explanation(dayRecord.day, selectedHall.name)}
              </p>
              <p className="text-xs text-[#71645D] italic">
                The same illustrative 30-day demonstration dataset is shown across all four venues
                because no independent live schedules exist.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8">
          <DemoNotice>{CALENDAR_DISCLOSURE}</DemoNotice>
        </div>
      </div>
    </section>
  );
}

export default AvailabilityCalendarSection;
