import activityData from "./activities.json";
import { publicAsset } from "@/lib/site-assets";

export const site = {
  name: "Isunga Cultural Community Tours",
  shortName: "Isunga Tours",
  url: "https://isungacommunitytours.com",
  description:
    "Authentic community-led cultural tours, nature walks and local experiences beside Kibale National Park in western Uganda.",
  phone: "+256 704 282 642",
  phoneHref: "+256704282642",
  whatsapp: "https://wa.me/256704282642?text=Hello%20Isunga%20Community%20Tours%2C%20I%20would%20like%20to%20plan%20a%20visit.",
  email: "isungacommunity@gmail.com",
  address: "Kibale National Park Headquarters, Isunga, Uganda",
  socials: {
    facebook: "https://www.facebook.com/isungacommunitytours/",
    instagram: "https://www.instagram.com/isungacommunity/",
    tiktok: "https://www.tiktok.com/@isungatours",
    tripadvisor:
      "https://www.tripadvisor.com/Attraction_Review-g608446-d18542503-Reviews-Isunga_Cultural_Community_Tours-Fort_Portal_Western_Region.html"
  }
};

const cardDetails = {
  "one-day-boda-tour": {
    cardTitle: "1-Day Community Boda Tour",
    image: publicAsset("/images/isunga-boda.jpg"),
    summary: "Ride through Kibale, crater-lake country and Isunga community life in one full day.",
    categories: ["popular", "adventure", "cultural", "nature"]
  },
  "three-day-kibale-fort-portal": {
    cardTitle: "3-Day Kibale & Fort Portal Tour",
    image: publicAsset("/images/slide-2.jpg"),
    summary: "Three days of wetlands, culture, crater lakes, coffee, vanilla and historic caves.",
    categories: ["popular", "adventure", "cultural", "nature"]
  },
  "tea-tour": {
    cardTitle: "Tea Plantation Tours",
    image: publicAsset("/images/isunga-tea-exprience.jpg"),
    summary: "Walk through green tea estates and discover Uganda’s tea culture from leaf to cup.",
    categories: ["popular", "nature"]
  },
  "cultural-dance": {
    cardTitle: "Cultural Music & Dances",
    image: publicAsset("/images/isunga-dances.jpg"),
    summary: "Feel the rhythm, stories and energy of Toro and Bakiga traditions first-hand.",
    categories: ["popular", "cultural"]
  },
  "crater-lakes": {
    cardTitle: "Crater Lakes Tour",
    image: publicAsset("/images/isunga-creator.jpg"),
    summary: "Explore an extraordinary volcanic landscape on foot and by canoe.",
    categories: ["adventure", "nature"]
  },
  birding: {
    cardTitle: "Birding Expeditions",
    image: publicAsset("/images/isunga-birding.jpg"),
    summary: "Spot the region’s remarkable birds with a knowledgeable local guide.",
    categories: ["nature"]
  },
  "top-of-world": {
    cardTitle: "Top of the World Hike",
    image: publicAsset("/images/top-of-the-world.jpg"),
    summary: "Hike to panoramic crater-lake views and discover pristine cold springs.",
    categories: ["popular", "adventure"]
  },
  "coffee-experience": {
    cardTitle: "Coffee Experience",
    image: publicAsset("/images/isunga-flavors.jpg"),
    summary: "Follow the journey from bean to cup with local growers and roasters.",
    categories: ["cultural"]
  },
  "traditional-life": {
    cardTitle: "Traditional Life",
    image: publicAsset("/images/isunga-culture.png"),
    summary: "Learn traditional gardening, cooking and daily-life skills with community hosts.",
    categories: ["cultural"]
  },
  "forest-trails": {
    cardTitle: "Forest Trails",
    image: publicAsset("/images/game-ride.jpg"),
    summary: "Explore forest-edge trails rich with primates, birds and plant life.",
    categories: ["nature", "adventure"]
  },
  "community-tour": {
    cardTitle: "Community Tours",
    image: publicAsset("/images/isunga-community-tour.jpg"),
    summary: "Meet local makers, farmers and families on an authentic village walk.",
    categories: ["popular", "cultural"]
  },
  "bigodi-swamp": {
    cardTitle: "Bigodi Swamp Walk",
    image: publicAsset("/images/isunga-bigodi.jpg"),
    summary: "Discover a community-protected wetland filled with birds and primates.",
    categories: ["nature"]
  },
  "boda-boda": {
    cardTitle: "Isunga Boda Tours",
    image: publicAsset("/images/isunga-boda.jpg"),
    summary: "See Uganda like a local on a guided motorcycle adventure through Isunga.",
    categories: ["adventure"]
  },
  "historic-caves": {
    cardTitle: "Historic Caves",
    image: publicAsset("/images/isunga-amabere.jpg"),
    summary: "Enter the legendary Amabere caves and hear stories rooted in Tooro history.",
    categories: ["adventure", "cultural"]
  }
};

const experienceOrder = [
  "one-day-boda-tour",
  "three-day-kibale-fort-portal",
  "tea-tour",
  "cultural-dance",
  "crater-lakes",
  "coffee-experience",
  "top-of-world",
  "birding",
  "community-tour",
  "forest-trails",
  "traditional-life",
  "historic-caves",
  "boda-boda",
  "bigodi-swamp"
];

export const experiences = experienceOrder.map((id) => {
  const activity = activityData.activities.find((item) => item.id === id);
  return { ...activity, ...cardDetails[id] };
});

export const testimonials = [
  {
    name: "Josephine Nalwanga",
    text: "The guides at Isunga Culture Centre were fabulous. We visited the cold springs and Top of the World, where we viewed different crater lakes."
  },
  {
    name: "Mica Zwick",
    text: "The tour included a tea plantation, Top of the World, a waterfall and many crater lakes. Our guide was kind and knew everything about the places."
  },
  {
    name: "Genell Dee H",
    text: "Our community walk guide was very knowledgeable and shared the history and cultural practices of the region. Very interesting and enlightening."
  },
  {
    name: "David L.",
    text: "The Bigodi Swamp Walk was incredible. Our local guide knew every bird call and shared fascinating stories about the ecosystem."
  }
];
