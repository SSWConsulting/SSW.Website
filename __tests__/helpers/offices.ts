import { describe, expect, it } from "@jest/globals";
import {
  isOfficeOpen,
  officeAddressLines,
  officeMapState,
  officeTimeZone,
  telHref,
  type Office,
} from "@/helpers/offices";
import layoutData from "../../content/global/index.json";

const offices: Office[] = layoutData.homePageOfficeList;
const byLocality = (locality: string) =>
  offices.find((office) => office.addressLocality === locality);

describe("officeTimeZone", () => {
  it("uses the state's time zone for Australian offices", () => {
    expect(officeTimeZone(byLocality("Sydney"))).toBe("Australia/Sydney");
    expect(officeTimeZone(byLocality("Brisbane"))).toBe("Australia/Brisbane");
  });

  it("uses the country's time zone for overseas offices", () => {
    expect(officeTimeZone(byLocality("Hangzhou, China"))).toBe("Asia/Shanghai");
    expect(officeTimeZone(byLocality("Strasbourg, France"))).toBe(
      "Europe/Paris"
    );
    expect(officeTimeZone(byLocality("North America"))).toBe(
      "America/New_York"
    );
  });

  it("gives every listed office a time zone", () => {
    for (const office of offices) {
      expect(officeTimeZone(office)).toBeDefined();
    }
  });
});

describe("officeMapState", () => {
  it("only places Australian offices on the map", () => {
    expect(officeMapState(byLocality("Melbourne"))).toBe("VIC");
    expect(officeMapState(byLocality("Hangzhou, China"))).toBeUndefined();
    // The US office's region is Delaware, not an Australian state.
    expect(officeMapState(byLocality("North America"))).toBeUndefined();
  });
});

describe("isOfficeOpen", () => {
  // Wednesday 9 December 2026, 00:00 UTC = 11:00 in Sydney, 01:00 in Paris.
  const wednesday = new Date(Date.UTC(2026, 11, 9, 0, 0));

  it("is open during local business hours", () => {
    expect(isOfficeOpen("Australia/Sydney", wednesday)).toBe(true);
  });

  it("is closed outside local business hours", () => {
    expect(isOfficeOpen("Europe/Paris", wednesday)).toBe(false);
  });

  it("closes at 6pm sharp", () => {
    // 07:00 UTC = 18:00 AEDT.
    const sixPm = new Date(Date.UTC(2026, 11, 9, 7, 0));
    expect(isOfficeOpen("Australia/Sydney", sixPm)).toBe(false);
  });

  it("is closed on weekends", () => {
    // Saturday 12 December 2026, 11:00 in Sydney.
    const saturday = new Date(Date.UTC(2026, 11, 12, 0, 0));
    expect(isOfficeOpen("Australia/Sydney", saturday)).toBe(false);
  });
});

describe("officeAddressLines", () => {
  it("joins the suburb, city, state and postcode", () => {
    expect(officeAddressLines(byLocality("Sydney"))).toEqual([
      "Level 1, 81-91 Military Road",
      "Neutral Bay, Sydney NSW 2089",
    ]);
  });

  it("drops the country suffix and a region that repeats the city", () => {
    expect(officeAddressLines(byLocality("Strasbourg, France"))[1]).toBe(
      "Strasbourg 67000"
    );
  });

  it("shows an online-only office without a street address", () => {
    expect(officeAddressLines(byLocality("North America"))).toEqual([
      "Online Only",
    ]);
  });
});

describe("telHref", () => {
  it("keeps only the plus sign and digits", () => {
    expect(telHref("+61 2 9953 3000")).toBe("tel:+61299533000");
  });
});
