export interface MessageItem {
  id: string;
  date: string;
  title: string;
  series: string;
  scripture: string;
  speaker: string;
  summary: string;
  duration: string;
  watchUrl: string;
  type: "Service Livestream" | "Weekly Preview" | "Special Service";
}

export const CURRENT_SERIES = {
  title: "A Child Is Born",
  season: "Advent & Christmas 2026 Series",
  description:
    "Walking through the Gospels to celebrate the miracle of the Incarnation—the Word made flesh, the promised King, and the Savior born for the world.",
  watchUrl: "https://www.facebook.com/fcctoulon/videos",
};

export const RECENT_MESSAGES: MessageItem[] = [
  {
    id: "hymn-sing-2026-12-27",
    date: "December 27, 2026",
    title: "Sunday Worship & Christmas Hymn Sing",
    series: "A Child Is Born",
    scripture: "Christmas Season Worship",
    speaker: "First Congregational Church of Toulon",
    summary:
      "A joyful post-Christmas Sunday worship service celebrating the birth of Christ through favorite hymns, Scripture, and congregational praise.",
    duration: "1:15:24",
    watchUrl: "https://www.facebook.com/fcctoulon/videos/4753435498222041/",
    type: "Service Livestream",
  },
  {
    id: "christmas-eve-2026-12-24",
    date: "December 24, 2026",
    title: "Joint Christmas Eve Candlelight Service",
    series: "A Child Is Born",
    scripture: "Luke 2 · Joint Service with Toulon Methodist Church",
    speaker: "Rev. Warton Hertz de Oliveira & Community Leaders",
    summary:
      "Carols, candlelight, and a Christmas Eve message celebrating the birth of our Savior together with our neighbors from Toulon Methodist Church.",
    duration: "1:23:35",
    watchUrl: "https://www.facebook.com/fcctoulon/videos/1176319238430863/",
    type: "Special Service",
  },
  {
    id: "newborn-king-2026-12-20",
    date: "December 20, 2026",
    title: "Where Is the Newborn King of the Jews?",
    series: "A Child Is Born",
    scripture: "Matthew 2:1–12",
    speaker: "Rev. Warton Hertz de Oliveira",
    summary:
      "Following the Magi’s search for the newborn King and what their worship teaches us about seeking and honoring Jesus today.",
    duration: "Sunday Message",
    watchUrl: "https://www.facebook.com/fcctoulon/videos",
    type: "Service Livestream",
  },
  {
    id: "word-became-child-2026-12-13",
    date: "December 13, 2026",
    title: "The Word Became a Child",
    series: "A Child Is Born",
    scripture: "John 1:1–14",
    speaker: "Rev. Warton Hertz de Oliveira",
    summary:
      "Exploring John’s prologue—how the eternal Word entered our world full of grace and truth to make his dwelling among us.",
    duration: "1:13:05",
    watchUrl: "https://www.facebook.com/fcctoulon/videos",
    type: "Service Livestream",
  },
  {
    id: "benedictus-2026-12-06",
    date: "December 6, 2026",
    title: "Benedictus: Blessed Be the Lord",
    series: "A Child Is Born",
    scripture: "Luke 1:67–79",
    speaker: "Rev. Warton Hertz de Oliveira",
    summary:
      "Zechariah’s song of praise—celebrating the God who keeps His promises and shines light into darkness through His Son.",
    duration: "1:14:21",
    watchUrl: "https://www.facebook.com/fcctoulon/videos",
    type: "Service Livestream",
  },
  {
    id: "word-at-work-rev22-2026-11-22",
    date: "November 22, 2026",
    title: "New Creation: The Consummation of the Gospel",
    series: "The Word at Work",
    scripture: "Revelation 22",
    speaker: "Rev. Warton Hertz de Oliveira",
    summary:
      "Closing our fall series “The Word at Work” in the final chapter of the Bible—God’s great redemption plan and the promise of a New Creation with no more sin, tears, or suffering.",
    duration: "Series Finale",
    watchUrl: "https://www.facebook.com/fcctoulon/videos",
    type: "Weekly Preview",
  },
];

export const SUNDAY_ORDER_OF_WORSHIP = {
  title: "Typical Sunday Order of Worship",
  time: "Sundays at 10:30 AM",
  note: "Printed bulletins are handed out at the doors each Sunday. To protect the privacy of our church family, personal prayer requests are shared in person during worship and privately with our Deacons rather than posted publicly online.",
  elements: [
    "Prelude & Welcome",
    "Call to Worship & Opening Hymn",
    "Announcements, Joys & Concerns",
    "Prayers for the People & The Lord’s Prayer",
    "Gloria Patri & Children’s Sermon",
    "Special Music or Adult Choir Anthem",
    "Worshiping Through Giving & Doxology",
    "Scripture Reading & Biblical Message",
    "Closing Hymn, Benediction & Postlude",
  ],
};
