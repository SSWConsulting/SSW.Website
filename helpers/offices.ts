import dayjs from "dayjs";
import timezone from "dayjs/plugin/timezone";
import utc from "dayjs/plugin/utc";
import { australiaStates } from "@/components/blocks/australiaStates";
import layoutData from "../content/global/index.json";

dayjs.extend(utc);
dayjs.extend(timezone);

export type Office = (typeof layoutData.homePageOfficeList)[number];

export const OFFICE_HOURS = { open: 9, close: 18 } as const;

// Offices outside Australia have no state on the map, so their time zone comes
// from the country instead.
const COUNTRY_TIME_ZONES: Record<string, string> = {
  China: "Asia/Shanghai",
  France: "Europe/Paris",
  USA: "America/New_York",
};

// The state an office sits in on the Australia map, if any.
export const officeMapState = (
  office: Pick<Office, "addressRegion">
): keyof typeof australiaStates | undefined =>
  office.addressRegion in australiaStates
    ? (office.addressRegion as keyof typeof australiaStates)
    : undefined;

export const officeTimeZone = (
  office: Pick<Office, "addressRegion" | "addressCountry">
): string | undefined => {
  const state = officeMapState(office);
  return state
    ? australiaStates[state].timeZone
    : COUNTRY_TIME_ZONES[office.addressCountry];
};

// Open 9am–6pm local time, Monday to Friday.
export const isOfficeOpen = (timeZone: string, now: Date): boolean => {
  const local = dayjs(now).tz(timeZone);
  const day = local.day();
  const hour = local.hour();
  return (
    day >= 1 &&
    day <= 5 &&
    hour >= OFFICE_HOURS.open &&
    hour < OFFICE_HOURS.close
  );
};

const ONLINE_ONLY = "online only";

// The street address and the "suburb, city state postcode" line. The country
// is left off: the cards show it on its own.
export const officeAddressLines = (office: Office): string[] => {
  if (office.streetAddress.toLowerCase() === ONLINE_ONLY) {
    return [office.streetAddress];
  }
  const city = office.addressLocality.split(",")[0];
  const cityLine = [
    city,
    office.addressRegion !== city && office.addressRegion,
    office.postalCode,
  ]
    .filter(Boolean)
    .join(" ");
  const suburb = "suburb" in office && office.suburb;
  return [office.streetAddress, suburb ? `${suburb}, ${cityLine}` : cityLine];
};

// "+61 2 9953 3000" -> "tel:+61299533000"
export const telHref = (phone: string) => `tel:${phone.replace(/[^+\d]/g, "")}`;
