// Single source of truth for the wedding details.
export const WEDDING_DATE = '2026-12-30T16:00:00+04:30'; // 30 December 2026 (9 Jadi), 4:00 PM Kabul
export const COUPLE = { first: 'Rafi', second: 'Halima' };
export const VENUE_NAME = 'Hotel Qasr Setareha · هوتل قصر ستاره‌ها';

// Google Maps looks the hall up by name, so it opens the business listing.
const MAP_QUERY = encodeURIComponent('Stars Palace قصر ستاره ها, Kabul International Airport, Kabul');
export const MAP_LINK = `https://www.google.com/maps/search/?api=1&query=${MAP_QUERY}`;
export const MAP_EMBED = `https://maps.google.com/maps?q=${MAP_QUERY}&z=15&output=embed`;

// Music. To play your own file (most reliable on phones), put it in
// public/audio/ and set MUSIC_FILE = '/audio/wedding.mp3'.
export const MUSIC_FILE = '';
export const YOUTUBE_VIDEO_ID = '19StO6rP_Q8'; // Maher Zain — For the Rest of My Life
