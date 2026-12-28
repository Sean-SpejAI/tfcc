export interface Ministry {
  id: string;
  eyebrow: string;
  title: string;
  schedule: string;
  summary: string;
  details: string[];
  photo: string;
  photoAlt: string;
  highlight?: string;
}

export const MINISTRIES: Ministry[] = [
  {
    id: "kids",
    eyebrow: "KIDS & FAMILIES",
    title: "Children’s Ministries & VBS",
    schedule: "Sundays at 10:30 AM · VBS 3rd Week of June",
    summary:
      "We love helping children know Jesus through warm, hands-on Bible stories, crafts, and multi-generational community.",
    details: [
      "Children’s Sermon every Sunday during the 10:30 AM worship service so kids feel seen and included in the sanctuary.",
      "Town-Wide Vacation Bible School during the third week of June—children travel between Toulon churches to learn themed Bible stories and make four take-home craft projects at our church.",
      "Seasonal family traditions including Rally Day in the fall and our annual community Trunk-or-Treat.",
    ],
    photo: "/images/vbs-1.jpg",
    photoAlt: "Children creating Bible crafts together at Vacation Bible School",
  },
  {
    id: "youth-young-adults",
    eyebrow: "YOUTH & YOUNG ADULTS",
    title: "Y&Y Bible Study",
    schedule: "Sundays at 5:00 PM · At the Parsonage",
    summary:
      "A relaxed, welcoming evening for teens and young adults to open Scripture, ask honest questions, and build lasting friendships.",
    details: [
      "Gathers on Sunday evenings at 5:00 PM at the church parsonage for Bible study and conversation.",
      "Open to high school students, college-age young adults, and friends from across Stark County—no prior Bible knowledge required.",
      "Check our Events page or follow our Facebook page for upcoming dates and special gatherings.",
    ],
    photo: "/images/sanctuary.jpg",
    photoAlt: "Young people and families gathered in the sanctuary of First Congregational Church of Toulon",
    highlight: "Active on Facebook — now featured right here on our website!",
  },
  {
    id: "men-of-fire",
    eyebrow: "MEN’S FELLOWSHIP",
    title: "Men of Fire",
    schedule: "Evening Gatherings · Bible Study & Fellowship",
    summary:
      "Men gathering around God’s Word, encouragement, and brotherhood to grow as disciples in our homes, workplaces, and community.",
    details: [
      "Evening Bible studies exploring core biblical themes—such as what Scripture teaches about the Church, the body of Christ, and living out everyday faith.",
      "Also connects with our Congo Men’s Group gatherings for fellowship, meals, and service.",
      "Every man is welcome, whether you’ve been at Toulon FCC for decades or are stepping in for the first time.",
    ],
    photo: "/images/exterior.jpg",
    photoAlt: "Historic brick facade and stained-glass window of First Congregational Church of Toulon",
  },
  {
    id: "choir-music",
    eyebrow: "WORSHIP & ARTS",
    title: "Adult Choir & Special Music",
    schedule: "Wednesdays (every other month) 6:30 PM · Sundays 10:10 AM",
    summary:
      "Music has been part of our worship since 1853. Directed by Angela Roark, our choir and guest musicians lift hearts every Sunday.",
    details: [
      "Adult Choir practices on Wednesday nights (every other month) at 6:30 PM and Sunday mornings at 10:10 AM from September through May.",
      "Directed by Angela Roark, a gifted pianist and vocal teacher, presenting inspirational anthems throughout the year.",
      "Special music is presented each Sunday by talented vocalists and instrumentalists from our congregation and community—including our summer months and annual Hymn Sings.",
      "Soprano, alto, tenor, bass, or simply love to sing? Everyone is warmly invited to join.",
    ],
    photo: "/images/choir.jpg",
    photoAlt: "Adult Choir singing in the sanctuary during Christmas worship",
  },
  {
    id: "missions",
    eyebrow: "MISSIONS & OUTREACH",
    title: "Mission Board & Community Care",
    schedule: "Year-Round · 22 Projects Locally & Globally",
    summary:
      "From our very first mission offering in January 1851 to today, generosity and practical neighbor-love are at the heart of who we are.",
    details: [
      "Our five-member Mission Board supports 22 local, national, and international mission projects through member giving and fellowship fundraisers.",
      "Monthly Food Pantry Focus collects targeted essentials (such as paper products and staples) for families right here in Stark County.",
      "Monthly Mission Spotlights highlight partners such as Freedom House and Menno Haven, alongside emergency one-time gifts for neighbors in need.",
      "Hosts fellowship breakfasts, lunches, and community soup suppers where freewill donations directly fuel mission outreach.",
    ],
    photo: "/images/stained-glass.jpg",
    photoAlt: "Stained-glass window of an open Bible and cross inside First Congregational Church of Toulon",
  },
];

export const CURRENT_MISSION_FOCUS = {
  monthLabel: "Current Mission Focus",
  foodPantryItem: "Paper products & household essentials for the Stark County Food Pantry",
  featuredPartners: ["Freedom House", "Menno Haven"],
  totalProjects: 22,
  scriptureQuote:
    "“Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.”",
  scriptureRef: "2 Corinthians 9:7",
};
