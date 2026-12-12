/* The invitation's details. Edit here; the page fills itself in from this file. */
window.INVITE = {
  bride: "Farisa",
  groom: "Rayees",
  brideFull: "Farisa Noushad",
  groomFull: "Muhammed Rayees",
  monogram: "FR",

  /* Format: "YYYY-MM-DDTHH:MM:00+05:30". While empty, the countdown and calendar stay hidden. */
  dateTime: "2026-12-26T16:30:00+05:30",

  /* Shown on the hero / date summary */
  timeText: "After Asar Namaz",
  venue: "Chenayannur Juma Masjid",
  venueShort: "Chenayannur Juma Masjid · Aysha Villa, Vellarampara",
  address: "",
  mapUrl: "https://maps.google.com/?q=12.069573,75.381569",
  eventName: "Nikah & Reception",

  /* Program schedule */
  events: [
    {
      dayLine: "Saturday · 26 December 2026",
      timeText: "After Asar Namaz",
      title: "Nikah",
      venue: "Chenayannur Juma Masjid",
      address: "",
      mapUrl: "https://maps.google.com/?q=12.069573,75.381569"
    },
    {
      dayLine: "Sunday · 27 December 2026",
      timeText: "12:00 PM",
      title: "Reception",
      venue: "Aysha Villa",
      address: "Street No: 03, Vellarampara",
      mapUrl: "https://maps.app.goo.gl/arQhPwUdgGghyu1L8"
    }
  ],

  brideParents: "Daughter of Noushad P & Sameera P",
  brideHome: "",
  groomParents: "Son of Abdulla Kutty & Sainaba P.V",
  groomHome: "",

  /* Shown after "With duas" in the footer */
  duasFrom: "",

  /* Google Apps Script Web App URL for RSVP. Deploy Code.gs as Web App and paste the URL here: */
  rsvpScriptUrl: "https://script.google.com/macros/s/AKfycbz4DFneiWlAAROK1EcWbegkxa849On0ax9_rLRBG-KOGZEjGnSvH_QeuA_9FgXIQoFs/exec",

  /* Add photos to assets/, e.g. "assets/couple.jpg". Portrait is the arch photo; gallery takes 4. */
  portrait: "assets/img7.jpeg",
  gallery: ["assets/img1.jpeg", "assets/img2.jpeg", "assets/img4.jpg", "assets/img4.jpeg"]
};
