export interface ChurchEvent {
  id: string;
  badge: string;
  title: string;
  when: string;
  where: string;
  description: string;
  category: "Worship" | "Groups" | "Community" | "Missions";
}

export const REGULAR_GATHERINGS: ChurchEvent[] = [
  {
    id: "sunday-worship",
    badge: "Every Sunday",
    title: "Sunday Morning Worship",
    when: "Sundays · 10:30 AM",
    where: "Sanctuary (218 N. Henderson St) & Facebook Live",
    description:
      "Gather in person or tune in online starting at 10:25 AM for hymns, choir/special music, Children’s Sermon, prayer, and biblical preaching.",
    category: "Worship",
  },
  {
    id: "yy-bible-study",
    badge: "Youth & Young Adults",
    title: "Y&Y Bible Study",
    when: "Sundays · 5:00 PM (see Facebook for upcoming dates)",
    where: "The Parsonage, Toulon",
    description:
      "Teens and young adults gathering for Scripture, real-life conversation, and fellowship.",
    category: "Groups",
  },
  {
    id: "men-of-fire",
    badge: "Men’s Group",
    title: "Men of Fire Bible Study",
    when: "Wednesday Evenings (periodic gatherings)",
    where: "First Congregational Church of Toulon",
    description:
      "Men digging into Scripture together, encouraging one another, and building strong friendships in Christ.",
    category: "Groups",
  },
  {
    id: "adult-choir",
    badge: "Music Ministry",
    title: "Adult Choir Rehearsals",
    when: "Wednesdays (every other month) 6:30 PM · Sundays 10:10 AM",
    where: "Sanctuary · September–May",
    description:
      "Directed by Angela Roark. New voices are always welcome—no auditions needed.",
    category: "Worship",
  },
];

export const SEASONAL_HIGHLIGHTS: ChurchEvent[] = [
  {
    id: "lenten-services",
    badge: "Late Winter / Spring",
    title: "Stark County Community Lenten Services & Soup Suppers",
    when: "Ash Wednesday through Good Friday · Sundays at 5:00 PM",
    where: "Rotating across Toulon & Wyoming area churches (including FCC Toulon)",
    description:
      "Churches across Stark County unite each Lent for worship, guest speakers, and warm community soup suppers—a cherished local tradition.",
    category: "Community",
  },
  {
    id: "town-vbs",
    badge: "June",
    title: "Town-Wide Vacation Bible School",
    when: "Third Week of June",
    where: "Partnering across Toulon churches",
    description:
      "A week of themed Bible stories, songs, and hands-on craft projects hosted right here at First Congregational Church for children across the community.",
    category: "Community",
  },
  {
    id: "rally-day-trunk",
    badge: "Fall",
    title: "Rally Day & Annual Trunk-or-Treat",
    when: "September & October",
    where: "218 N. Henderson St, Toulon",
    description:
      "Welcoming families back for the fall ministry season and opening our doors and street for safe, joyful Trunk-or-Treat fun with our Toulon neighbors.",
    category: "Community",
  },
  {
    id: "mission-meals",
    badge: "Throughout the Year",
    title: "Mission Board Fellowship Breakfasts & Lunches",
    when: "Scheduled Throughout the Year",
    where: "Fellowship Hall",
    description:
      "Good food and warm conversation where freewill offerings directly support our 22 local, national, and international mission partners.",
    category: "Missions",
  },
  {
    id: "christmas-eve",
    badge: "December 24",
    title: "Joint Christmas Eve Candlelight Service",
    when: "December 24 · 7:00 PM",
    where: "With Toulon Methodist Church",
    description:
      "Carols, Scripture, candlelight, and a celebration of the birth of Jesus shared together with our neighbors across Toulon.",
    category: "Worship",
  },
];
