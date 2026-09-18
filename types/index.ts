export type CategorySlug =
  | "art-collectibles"
  | "clothing-textiles"
  | "jewellery-accessories"
  | "home-living"
  | "crafts-heritage";

export interface Category {
  id: string;
  slug: CategorySlug;
  name: string;
  description?: string;
}

export interface State {
  id: string;
  slug: string;
  name: string;
  description?: string;
}

export interface Maker {
  id: string;
  slug: string;
  name: string;
  location: string;
  craft: string;
  bio?: string;
  profileImage?: string;
  coverImage?: string;
}

export interface Product {
  id: string;
  slug: string;
  title: string;
  makerId: string;
  category: CategorySlug;
  stateSlug: string;
  price: number;
  currency: string;
  images: string[];
  description?: string;
  materials?: string[];
  dimensions?: string;
}

export interface Collection {
  id: string;
  slug: string;
  title: string;
  description?: string;
  coverImage?: string;
  productIds: string[];
}

export interface Story {
  id: string;
  slug: string;
  title: string;
  excerpt?: string;
  coverImage?: string;
  author?: string;
  publishedAt?: string;
}

export interface Auction {
  id: string;
  slug: string;
  title: string;
  status: "upcoming" | "live" | "ended";
  startsAt: string;
  endsAt: string;
}

export interface AuctionLot {
  id: string;
  auctionId: string;
  title: string;
  startingBid: number;
  currentBid?: number;
  reservePrice?: number;
}

export interface User {
  id: string;
  email: string;
  name?: string;
  avatarUrl?: string;
}
