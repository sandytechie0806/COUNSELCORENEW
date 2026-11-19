/**
 * CounselCore - Location Data powered by country-state-city
 * Full global coverage across 250 countries, states/provinces, and cities,
 * plus international dial codes and flag emoji mapping.
 */

import { Country, State, City, ICountry, IState, ICity } from "country-state-city";

export interface DialCodeOption {
  name: string;
  code: string; // ISO code e.g. "IN"
  dialCode: string; // "+91"
  flag: string; // "🇮🇳"
}

// All country names, with India first followed by other major jurisdictions, then alphabetical
const allRawCountries = Country.getAllCountries();

const PRIORITY_COUNTRY_NAMES = [
  "India",
  "United States",
  "United Kingdom",
  "United Arab Emirates",
  "Singapore",
  "Canada",
  "Australia",
  "Germany",
];

const priorityList = PRIORITY_COUNTRY_NAMES.filter((name) =>
  allRawCountries.some((c) => c.name.toLowerCase() === name.toLowerCase())
);

const remainingCountries = allRawCountries
  .map((c) => c.name)
  .filter((name) => !priorityList.includes(name))
  .sort((a, b) => a.localeCompare(b));

export const COUNTRIES: string[] = [...priorityList, ...remainingCountries];

function findCountry(countryNameOrCode: string = ""): ICountry | undefined {
  const query = (countryNameOrCode || "").trim().toLowerCase();
  if (!query) return undefined;
  return allRawCountries.find(
    (c) => c.isoCode.toLowerCase() === query || c.name.toLowerCase() === query
  );
}

function findState(countryIso: string, stateNameOrCode: string = ""): IState | undefined {
  const query = (stateNameOrCode || "").trim().toLowerCase();
  if (!query) return undefined;
  const states = State.getStatesOfCountry(countryIso);
  return states.find(
    (s) => s.isoCode.toLowerCase() === query || s.name.toLowerCase() === query
  );
}

export function getStatesForCountry(countryNameOrCode: string = "India"): string[] {
  const c = findCountry(countryNameOrCode) || findCountry("India");
  if (!c) return [];
  const states = State.getStatesOfCountry(c.isoCode);
  return states.map((s) => s.name);
}

export function getCitiesForState(stateNameOrCode: string, countryNameOrCode: string = "India"): string[] {
  const c = findCountry(countryNameOrCode) || findCountry("India");
  if (!c) return [];
  const s = findState(c.isoCode, stateNameOrCode);
  if (!s) return [];
  const cities = City.getCitiesOfState(c.isoCode, s.isoCode);
  const uniqueNames = Array.from(new Set(cities.map((city) => city.name)));
  return uniqueNames;
}

export function isCityInState(city: string, state: string, country: string = "India"): boolean {
  if (!city || !state) return false;
  const cities = getCitiesForState(state, country);
  return cities.some((c) => c.toLowerCase() === city.trim().toLowerCase());
}

export function formatLocationString(city: string, state: string, country: string = "India"): string {
  const parts = [city, state, country].map((p) => (p || "").trim()).filter(Boolean);
  return parts.join(", ");
}

export function parseLocationString(location: string = ""): {
  country: string;
  state: string;
  city: string;
} {
  const trimmed = (location || "").trim();
  if (!trimmed) {
    return { country: "India", state: "", city: "" };
  }

  const parts = trimmed.split(/[,/]+/).map((p) => p.trim()).filter(Boolean);

  if (parts.length === 1) {
    const matchedCountry = findCountry(parts[0]);
    if (matchedCountry) {
      return { country: matchedCountry.name, state: "", city: "" };
    }
    // Check if it's an Indian state
    const indiaStates = getStatesForCountry("India");
    const matchedState = indiaStates.find((s) => s.toLowerCase() === parts[0].toLowerCase());
    if (matchedState) {
      return { country: "India", state: matchedState, city: "" };
    }
    return { country: "India", state: "", city: parts[0] };
  }

  if (parts.length === 2) {
    const matchedCountry = findCountry(parts[1]);
    if (matchedCountry) {
      const statesOfCountry = getStatesForCountry(matchedCountry.name);
      const matchedState = statesOfCountry.find((s) => s.toLowerCase() === parts[0].toLowerCase());
      if (matchedState) {
        return { country: matchedCountry.name, state: matchedState, city: "" };
      }
      return { country: matchedCountry.name, state: "", city: parts[0] };
    }

    const indiaStates = getStatesForCountry("India");
    const matchedIndiaState = indiaStates.find((s) => s.toLowerCase() === parts[1].toLowerCase());
    if (matchedIndiaState) {
      return { country: "India", state: matchedIndiaState, city: parts[0] };
    }

    return { country: "India", state: parts[1], city: parts[0] };
  }

  const lastPart = parts[parts.length - 1];
  const secondLastPart = parts[parts.length - 2];
  const matchedCountry = findCountry(lastPart)?.name || lastPart;
  const state = secondLastPart;
  const city = parts.slice(0, parts.length - 2).join(", ");

  return { country: matchedCountry, state, city };
}

// ======================== DIAL CODES ========================

export function getAllDialCodes(): DialCodeOption[] {
  const priorityCodes = ["IN", "US", "GB", "AE", "SG", "CA", "AU", "DE"];
  
  const mapped: DialCodeOption[] = allRawCountries
    .filter((c) => Boolean(c.phonecode))
    .map((c) => ({
      name: c.name,
      code: c.isoCode,
      dialCode: c.phonecode.startsWith("+") ? c.phonecode : `+${c.phonecode}`,
      flag: c.flag || "🌐",
    }));

  const priorityItems = priorityCodes
    .map((code) => mapped.find((m) => m.code === code))
    .filter((item): item is DialCodeOption => Boolean(item));

  const otherItems = mapped
    .filter((m) => !priorityCodes.includes(m.code))
    .sort((a, b) => a.name.localeCompare(b.name));

  return [...priorityItems, ...otherItems];
}

export function getDialCodeForCountry(countryNameOrCode: string = "India"): DialCodeOption {
  const c = findCountry(countryNameOrCode) || findCountry("India");
  if (!c) {
    return { name: "India", code: "IN", dialCode: "+91", flag: "🇮🇳" };
  }
  return {
    name: c.name,
    code: c.isoCode,
    dialCode: c.phonecode.startsWith("+") ? c.phonecode : `+${c.phonecode}`,
    flag: c.flag || "🌐",
  };
}
