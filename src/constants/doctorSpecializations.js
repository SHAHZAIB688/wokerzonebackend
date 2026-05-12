/**
 * Allowed worker trade / service categories (signup + profile updates).
 * Keep in sync with frontend: PerscriptoFrontend/.../HomeConstants.js → DOCTOR_SIGNUP_SPECIALIZATIONS
 */
const DOCTOR_SPECIALIZATION_OPTIONS = [
  "General Handyman",
  "Electrician",
  "Plumber",
  "Carpenter",
  "Painter",
  "Mason & Tiler",
  "HVAC Technician",
  "Welder",
  "Roofer",
  "Locksmith",
  "Appliance Repair",
  "Pest Control",
  "Deep Cleaner",
  "Gardener & Landscaper",
  "Moving & Packing",
  "Security System Installer",
  "CCTV & Alarm Technician",
  "Auto Mechanic",
  "Steel Fabricator",
  "Scaffold Worker",
  "General Laborer",
  "Glass & Aluminum Installer",
];

function isValidDoctorSpecialization(value) {
  const s = String(value ?? "").trim();
  return s.length > 0 && DOCTOR_SPECIALIZATION_OPTIONS.includes(s);
}

module.exports = {
  DOCTOR_SPECIALIZATION_OPTIONS,
  isValidDoctorSpecialization,
};
