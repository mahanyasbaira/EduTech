import axios from "axios";
import dotenv from "dotenv";

dotenv.config();

const googleApiKey = process.env.GOOGLE_MAPS_API_KEY;
if (!googleApiKey) {
  throw new Error("GOOGLE_MAPS_API_KEY is required for college finder");
}

export interface CollegeSummary {
  name: string;
  rating: number;
  address: string;
  latitude: number;
  longitude: number;
}

export const findColleges = async (query: string): Promise<CollegeSummary[]> => {
  const url = "https://maps.googleapis.com/maps/api/place/textsearch/json";
  const params = { key: googleApiKey, query: `${query} college India`, type: "university" };
  const response = await axios.get(url, { params });
  return response.data.results?.slice(0, 5).map((item: any) => ({
    name: item.name,
    rating: item.rating ?? 0,
    address: item.formatted_address,
    latitude: item.geometry?.location?.lat,
    longitude: item.geometry?.location?.lng
  })) ?? [];
};
