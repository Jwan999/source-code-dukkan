import { describe, it, expect } from "vitest";
import { deliveryDaysFor, deliveryMessage, estimateDelivery } from "./estimateDelivery";

// Times are written in UTC. Iraq is UTC+3, so 09:00 UTC is 12:00 noon in Erbil.

describe("estimateDelivery", () => {
  it("knows the main cities", () => {
    expect(deliveryDaysFor("Erbil")).toBe(1);
    expect(deliveryDaysFor(" Basra ")).toBe(3);
  });

  it("delivers to Erbil the next day", () => {
    const mondayNoon = new Date("2026-11-16T09:00:00Z"); // Monday
    expect(deliveryMessage("Erbil", mondayNoon)).toBe("Arrives on Tuesday 17 November");
  });

  it("skips Friday", () => {
    const thursdayNoon = new Date("2026-11-19T09:00:00Z"); // Thursday
    // Erbil = 1 day. Friday is skipped, so Saturday.
    expect(estimateDelivery("Erbil", thursdayNoon)?.toISOString().slice(0, 10)).toBe(
      "2026-11-21"
    );
  });

  // ---------------------------------------------------------------
  // YOUR TESTS: add your three unusual inputs below.
  // Example ideas: a city spelled another way ("Sulaimani", "Hawler"),
  // a city that is not in the list, or an order placed late at night
  // in Erbil.
  // ---------------------------------------------------------------
  const mondayNoonUtc = new Date("2026-11-16T09:00:00Z"); // Monday

  it.each([
    ["Hilla", "Hilla"],
    ["  Hilla  ", "Hilla"],
    ["Hawler", "Hawler"],
    ["أربيل", "أربيل"],
    ["constructor", "constructor"],
  ])("gives no estimate for a city we don't serve: %j", (city, shown) => {
    expect(deliveryDaysFor(city)).toBeNull();
    expect(estimateDelivery(city, mondayNoonUtc)).toBeNull();
    expect(deliveryMessage(city, mondayNoonUtc)).toBe(`We don't deliver to ${shown} yet`);
  });

  it.each(["", "   "])("asks for a city when the input is empty: %j", (city) => {
    expect(deliveryDaysFor(city)).toBeNull();
    expect(estimateDelivery(city, mondayNoonUtc)).toBeNull();
    expect(deliveryMessage(city, mondayNoonUtc)).toBe("Please enter your city");
  });

  it.each(["Arbil", "Hewler", " HEWLER "])("treats %j as Erbil", (city) => {
    expect(deliveryDaysFor(city)).toBe(1);
    expect(estimateDelivery(city, mondayNoonUtc)?.toISOString().slice(0, 10)).toBe("2026-11-17");
    expect(deliveryMessage(city, mondayNoonUtc)).toBe("Arrives on Tuesday 17 November");
  });

  it.each(["toString", "__proto__", "hasOwnProperty"])(
    "gives no estimate for a built-in object key: %j",
    (city) => {
      expect(deliveryDaysFor(city)).toBeNull();
      expect(estimateDelivery(city, mondayNoonUtc)).toBeNull();
      expect(deliveryMessage(city, mondayNoonUtc)).toBe(`We don't deliver to ${city} yet`);
    }
  );

  it("delivers to Baghdad in 2 days", () => {
    expect(deliveryDaysFor("Baghdad")).toBe(2);
    expect(estimateDelivery("Baghdad", mondayNoonUtc)?.toISOString().slice(0, 10)).toBe(
      "2026-11-18"
    );
    expect(deliveryMessage("Baghdad", mondayNoonUtc)).toBe("Arrives on Wednesday 18 November");
  });

  it("still skips Friday for Basra ordered on a Thursday", () => {
    const thursdayNoonUtc = new Date("2026-11-19T09:00:00Z"); // Thursday
    // Basra = 3 days: Saturday, Sunday, Monday (Friday skipped).
    expect(deliveryMessage("Basra", thursdayNoonUtc)).toBe("Arrives on Monday 23 November");
  });
});
