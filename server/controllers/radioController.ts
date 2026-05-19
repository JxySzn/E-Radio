import { Context } from "hono";

// Radio station data structure
interface RadioStation {
  id: string;
  name: string;
  country: string;
  genre: string;
  streamUrl: string;
  website?: string;
  favicon?: string;
}

// In-memory cache for stations (you can replace with DB later)
let cachedStations: RadioStation[] = [];
let lastFetchTime = 0;
const CACHE_DURATION = 5 * 60 * 1000; // 5 minutes

/**
 * Get all radio stations
 * Uses Radio Browser API (free, community-driven, 30k+ stations worldwide)
 * @see https://www.radio-browser.info/
 */
export const getAllStations = async (c: Context) => {
  try {
    const { limit = 50, offset = 0, country, genre, search } = c.req.query();
    
    // Check cache first
    const now = Date.now();
    if (cachedStations.length === 0 || now - lastFetchTime > CACHE_DURATION) {
      // Fetch from Radio Browser API
      const baseUrl = "https://de1.api.radio-browser.info/json/stations/search";
      const params = new URLSearchParams({
        limit: limit.toString(),
        offset: offset.toString(),
        order: "clickcount",
        reverse: "true",
      });
      
      if (country) params.append("countrycode", country.toUpperCase());
      if (genre) params.append("tag", genre.toLowerCase());
      if (search) params.append("name", search);
      
      const response = await fetch(`${baseUrl}?${params}`);
      if (!response.ok) throw new Error("Failed to fetch stations");
      
      const data = await response.json();
      cachedStations = data.map((station: any) => ({
        id: station.stationuuid,
        name: station.name,
        country: station.country,
        genre: station.tags.split(",")[0] || "Unknown",
        streamUrl: station.url_resolved,
        website: station.homepage,
        favicon: station.favicon,
      }));
      
      lastFetchTime = now;
    }
    
    // Apply client-side filtering if needed
    let filtered = cachedStations;
    if (search && !c.req.query("search")) {
      const searchLower = search.toLowerCase();
      filtered = cachedStations.filter(s => 
        s.name.toLowerCase().includes(searchLower) ||
        s.country.toLowerCase().includes(searchLower)
      );
    }
    
    return c.json({
      success: true,
      count: filtered.length,
      stations: filtered,
    });
    
  } catch (err) {
    const error = err as Error;
    return c.json({ 
      success: false, 
      error: error.message,
      message: "Failed to fetch radio stations" 
    }, 500);
  }
};

/**
 * Get popular/trending stations
 */
export const getPopularStations = async (c: Context) => {
  try {
    const limit = c.req.query("limit") || "20";
    
    const response = await fetch(
      `https://de1.api.radio-browser.info/json/stations/topclick/${limit}`
    );
    
    if (!response.ok) throw new Error("Failed to fetch popular stations");
    
    const data = await response.json();
    const stations = data.map((station: any) => ({
      id: station.stationuuid,
      name: station.name,
      country: station.country,
      genre: station.tags.split(",")[0] || "Unknown",
      streamUrl: station.url_resolved,
      website: station.homepage,
      favicon: station.favicon,
    }));
    
    return c.json({
      success: true,
      count: stations.length,
      stations,
    });
    
  } catch (err) {
    const error = err as Error;
    return c.json({ 
      success: false, 
      error: error.message 
    }, 500);
  }
};

/**
 * Get stations by country
 */
export const getStationsByCountry = async (c: Context) => {
  try {
    const countryCode = c.req.param("countryCode");
    const limit = c.req.query("limit") || "50";
    
    if (!countryCode) {
      return c.json({ error: "Country code required" }, 400);
    }
    
    const response = await fetch(
      `https://de1.api.radio-browser.info/json/stations/bycountrycodeexact/${countryCode.toUpperCase()}?limit=${limit}&order=clickcount&reverse=true`
    );
    
    if (!response.ok) throw new Error("Failed to fetch stations");
    
    const data = await response.json();
    const stations = data.map((station: any) => ({
      id: station.stationuuid,
      name: station.name,
      country: station.country,
      genre: station.tags.split(",")[0] || "Unknown",
      streamUrl: station.url_resolved,
      website: station.homepage,
      favicon: station.favicon,
    }));
    
    return c.json({
      success: true,
      count: stations.length,
      stations,
    });
    
  } catch (err) {
    const error = err as Error;
    return c.json({ 
      success: false, 
      error: error.message 
    }, 500);
  }
};

/**
 * Get stations by genre/tag
 */
export const getStationsByGenre = async (c: Context) => {
  try {
    const genre = c.req.param("genre");
    const limit = c.req.query("limit") || "50";
    
    if (!genre) {
      return c.json({ error: "Genre required" }, 400);
    }
    
    const response = await fetch(
      `https://de1.api.radio-browser.info/json/stations/bytag/${encodeURIComponent(genre.toLowerCase())}?limit=${limit}&order=clickcount&reverse=true`
    );
    
    if (!response.ok) throw new Error("Failed to fetch stations");
    
    const data = await response.json();
    const stations = data.map((station: any) => ({
      id: station.stationuuid,
      name: station.name,
      country: station.country,
      genre: station.tags.split(",")[0] || "Unknown",
      streamUrl: station.url_resolved,
      website: station.homepage,
      favicon: station.favicon,
    }));
    
    return c.json({
      success: true,
      count: stations.length,
      stations,
    });
    
  } catch (err) {
    const error = err as Error;
    return c.json({ 
      success: false, 
      error: error.message 
    }, 500);
  }
};

/**
 * Search stations by name
 */
export const searchStations = async (c: Context) => {
  try {
    const query = c.req.query("q");
    const limit = c.req.query("limit") || "30";
    
    if (!query) {
      return c.json({ error: "Search query required" }, 400);
    }
    
    const response = await fetch(
      `https://de1.api.radio-browser.info/json/stations/byname/${encodeURIComponent(query)}?limit=${limit}&order=clickcount&reverse=true`
    );
    
    if (!response.ok) throw new Error("Failed to search stations");
    
    const data = await response.json();
    const stations = data.map((station: any) => ({
      id: station.stationuuid,
      name: station.name,
      country: station.country,
      genre: station.tags.split(",")[0] || "Unknown",
      streamUrl: station.url_resolved,
      website: station.homepage,
      favicon: station.favicon,
    }));
    
    return c.json({
      success: true,
      count: stations.length,
      stations,
    });
    
  } catch (err) {
    const error = err as Error;
    return c.json({ 
      success: false, 
      error: error.message 
    }, 500);
  }
};

/**
 * Get all available countries
 */
export const getCountries = async (c: Context) => {
  try {
    const response = await fetch(
      "https://de1.api.radio-browser.info/json/countries"
    );
    
    if (!response.ok) throw new Error("Failed to fetch countries");
    
    const data = await response.json();
    const countries = data.map((country: any) => ({
      name: country.name,
      code: country.iso_3166_1,
      stationCount: country.stationcount,
    })).sort((a: any, b: any) => b.stationcount - a.stationcount);
    
    return c.json({
      success: true,
      count: countries.length,
      countries,
    });
    
  } catch (err) {
    const error = err as Error;
    return c.json({ 
      success: false, 
      error: error.message 
    }, 500);
  }
};

/**
 * Get all available genres/tags
 */
export const getGenres = async (c: Context) => {
  try {
    const response = await fetch(
      "https://de1.api.radio-browser.info/json/tags"
    );
    
    if (!response.ok) throw new Error("Failed to fetch genres");
    
    const data = await response.json();
    const genres = data.map((tag: any) => ({
      name: tag.name,
      stationCount: tag.stationcount,
    })).sort((a: any, b: any) => b.stationcount - a.stationcount);
    
    return c.json({
      success: true,
      count: genres.length,
      genres,
    });
    
  } catch (err) {
    const error = err as Error;
    return c.json({ 
      success: false, 
      error: error.message 
    }, 500);
  }
};
