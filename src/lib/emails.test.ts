import { describe, expect, it } from "vitest";
import { parseEmailList } from "./emails";

describe("parseEmailList", () => {
  it("splits several alert addresses", () => {
    expect(parseEmailList("a@x.com, b@y.com")).toEqual(["a@x.com", "b@y.com"]);
    expect(parseEmailList("a@x.com;b@y.com  c@z.com")).toEqual(["a@x.com", "b@y.com", "c@z.com"]);
  });
  it("drops junk and duplicates, and falls back when empty", () => {
    expect(parseEmailList("a@x.com, nope, a@x.com")).toEqual(["a@x.com"]);
    expect(parseEmailList("")).toEqual(["liftcrewnj@gmail.com"]);
    expect(parseEmailList(undefined)).toEqual(["liftcrewnj@gmail.com"]);
  });
});
