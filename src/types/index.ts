export type Category = "park" | "cafe" | "nature" | "quiet" | "viewpoint" | "walk";

export type PlaceStatus = "pending" | "approved";

export type Tag =
  | "quiet" | "urban" | "countryside" | "forest" | "fields"
  | "lake" | "scenic" | "hidden" | "popular" | "family" | "walking";

export const TAGS: Tag[] = [
  "quiet", "urban", "countryside", "forest", "fields",
  "lake", "scenic", "hidden", "popular", "family", "walking",
];

export const UK_CITIES = [
  "London", "Manchester", "Birmingham", "Leeds", "Bristol",
  "Liverpool", "Edinburgh", "Glasgow", "Cardiff", "Belfast",
  "Sheffield", "Nottingham", "Newcastle", "Brighton", "Bath",
  "Oxford", "Cambridge", "York", "Inverness", "Swansea",
] as const;

export type UKCity = (typeof UK_CITIES)[number];

export const CATEGORIES: Category[] = ["park", "cafe", "nature", "quiet", "viewpoint", "walk"];

export interface Place {
  id: string;
  title: string;
  description: string;
  category: Category;
  location: UKCity;
  image: string;
  status: PlaceStatus;
  tags: Tag[];
  facilities: string[];
}

export interface User {
  id: string;
  username: string;
  email: string;
}

export interface Like {
  userId: string;
  placeId: string;
}

export interface Save {
  userId: string;
  placeId: string;
}
