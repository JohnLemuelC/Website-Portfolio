/**
 * The two verified calls from the Evergreen Backup Receptionist build.
 *
 * Text is the exact transcript from the deliverables pack. Timings came from
 * running the recordings back through Whisper, and the waveform buckets are
 * real RMS values off the MP3s rather than decoration, so the bars line up
 * with what you hear.
 *
 * Callers are dummy. The business is real.
 */

import type { VoiceSampleProps } from "@/components/VoiceSample";

const QUOTE_PEAKS = [
  0.1, 0.1, 0.47, 0.79, 0.81, 0.64, 0.54, 0.47, 1.0, 0.72, 0.61, 0.81, 0.69, 0.67, 0.7, 0.7, 0.63,
  0.9, 0.7, 0.85, 0.44, 0.82, 0.77, 0.62, 0.62, 0.49, 0.56, 0.92, 0.69, 0.74, 0.49, 0.44, 0.89,
  0.79, 0.96, 0.53, 0.81, 0.57, 0.79, 0.73, 0.55, 0.73, 0.4, 0.81, 0.67, 0.89, 0.62, 0.88, 0.57,
  0.4, 0.74, 0.38, 0.88, 0.76, 0.72, 0.84, 0.51, 0.74, 0.82, 0.71, 0.72, 0.83, 0.66, 0.7, 0.52,
  0.59, 0.88, 0.79, 0.63, 0.73, 0.54, 0.1,
];

const URGENT_PEAKS = [
  0.1, 0.1, 0.1, 0.1, 0.1, 0.1, 0.78, 0.73, 0.46, 0.76, 0.71, 0.47, 0.6, 0.1, 0.23, 0.98, 0.7,
  0.53, 0.66, 0.72, 0.63, 0.54, 0.1, 0.5, 0.81, 0.89, 0.68, 0.6, 0.45, 0.73, 0.57, 0.3, 0.73, 0.7,
  0.5, 0.21, 0.91, 0.68, 0.86, 1.0, 0.8, 0.44, 0.1, 0.57, 0.6, 0.88, 0.77, 0.64, 0.62, 0.5, 0.53,
  0.37, 0.56, 0.1, 0.53, 0.1, 0.82, 0.84, 0.56, 0.62, 0.64, 0.44, 0.7, 0.46, 0.72, 0.79, 0.6, 0.61,
  0.1, 0.1, 0.1, 0.1,
];

/** The quote call: caller wants a 30 yard, agent captures everything and routes to Quote. */
export const EVERGREEN_QUOTE_CALL: VoiceSampleProps = {
  src: "/audio/evergreen-sample-call.mp3",
  peaks: QUOTE_PEAKS,
  tag: "Verified call",
  meta: "Inbound quote request · Vapi on Claude Sonnet 4.6",
  callerLabel: "Caller",
  caption:
    "The agent quotes the published range for a 30 yard, captures name, number, city, zip, debris type, timeline and placement, warns about street permits without ruling on them, then reads the whole lot back before hanging up. The lead was in GoHighLevel about a second later, tagged Quote.",
  disclaimer:
    "A real run through the live system, not a mock-up. The business is real, the caller and call data are dummy for the trial.",
  transcript: [
    { t: 0, who: "agent", text: "Thanks for calling Evergreen Waste and Recycling. This is the automated assistant. This call may be recorded. How can I help you today?" },
    { t: 15.3, who: "caller", text: "I need a 30-yard dumpster." },
    { t: 18.1, who: "agent", text: "Great, a 30-yard is a solid choice for bigger projects. Those start in the 550 dollars to 650 dollar range. The free quote will nail down the exact price based on weight, rental length, and where we're placing it. Let me get a few details so the team can follow up with you. What's your name?" },
    { t: 36.1, who: "caller", text: "Greg Dalton." },
    { t: 38.8, who: "agent", text: "Nice to meet you, Greg. And what's the best callback number for you?" },
    { t: 43.3, who: "caller", text: "954-555-4321." },
    { t: 49.8, who: "agent", text: "Got it, 954-555-4321. What city and ZIP code is the dumpster going to?" },
    { t: 57.0, who: "caller", text: "Fort Lauderdale. 33308." },
    { t: 62.1, who: "agent", text: "Perfect. Fort Lauderdale, 33308 is right in our service area. What's the project? I want to make sure the 30-yard is the right fit for you." },
    { t: 71.6, who: "caller", text: "It's for a home renovation." },
    { t: 73.8, who: "agent", text: "Good, that makes sense for a reno. What kind of debris are you expecting? Things like drywall, flooring, lumber, or a mix of everything?" },
    { t: 84.0, who: "caller", text: "Drywall, flooring and other stuff." },
    { t: 87.9, who: "agent", text: "Got it, mixed renovation debris. And when do you need the dumpster dropped off, and how long are you thinking you'll need it?" },
    { t: 95.8, who: "caller", text: "Next Monday, about 2 weeks." },
    { t: 99.6, who: "agent", text: "Perfect. Next Monday for 2 weeks, that works. Just to confirm, do you have a spot for it, a driveway, or street placement? A private driveway usually doesn't need a permit, but street placement can depending on the city." },
    { t: 115.5, who: "caller", text: "It's going to be on my driveway." },
    { t: 120.1, who: "agent", text: "Great, driveway placement keeps it simple. Let me read back what I have before I let you go. Name: Greg Dalton. Callback number: 954-555-4321. Service: 30-yard dumpster rental. Location: Fort Lauderdale, 33308. Project: home renovation, mixed debris including drywall and flooring. Drop-off: next Monday, 2-week rental, placement: private driveway. Does that all sound right?" },
    { t: 149.7, who: "caller", text: "Yeah." },
    { t: 150.7, who: "agent", text: "Perfect. The team will reach out to confirm the quote and get you scheduled. They're available 7 days a week, 7:30 AM to 9:00 PM, so you should hear back soon. Thanks for calling Evergreen Waste and Recycling. Have a great day!" },
  ],
};

/** The escalation call: upset caller, existing order, live transfer out. */
export const EVERGREEN_URGENT_CALL: VoiceSampleProps = {
  src: "/audio/evergreen-urgent-call.mp3",
  peaks: URGENT_PEAKS,
  tag: "Verified call · escalation",
  meta: "Existing order gone wrong · live transfer fired",
  callerLabel: "Caller",
  caption:
    "An upset caller whose dumpster was never collected. The agent does not try to solve it. It takes the name and number first so the team still has them if the call drops, marks the lead Emergency, and hands the live call to a person. 70 seconds, start to transfer.",
  disclaimer:
    "A real run through the live system. The transfer target is a placeholder number for the trial; in production it rings dispatch.",
  transcript: [
    { t: 0, who: "agent", text: "Thanks for calling Evergreen Waste and Recycling. This is the automated assistant. This call may be recorded. How can I help you today?" },
    { t: 15.8, who: "caller", text: "I still have a 30-yard pickup that was scheduled for yesterday, but it's still sitting on my driveway and blocking it." },
    { t: 25.2, who: "agent", text: "I'm sorry to hear that. I understand how frustrating that is, especially with your driveway blocked. Let me get your details so I can get the right person on this right away. Can I get your name and the best callback number for you?" },
    { t: 38.0, who: "caller", text: "It's Dana Whitfield, 954-555-0172." },
    { t: 46.5, who: "agent", text: "Got it, Dana. And just to confirm, the callback number is 954-555-0172. Is that right?" },
    { t: 57.5, who: "caller", text: "Yes." },
    { t: 59.6, who: "agent", text: "Thank you, Dana. This sounds like an urgent situation with an existing order, so I'm going to connect you directly to our team right now. One moment while I transfer you. I'm connecting you with a team member now, please hold for just a moment." },
  ],
};
