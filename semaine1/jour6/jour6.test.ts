import _ from "lodash";
import { afterEach, describe, expect, it, vi } from "vitest";
import { countByRole, createSearch, groupBy, users } from "./jour6.js";

describe("jour 6", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("countByRole", () => {
    expect(countByRole(users)).toEqual({ admin: 1, viewer: 2 });
  });

  it("groupBy maison = _.groupBy", () => {
    const mine = groupBy(users, (u) => u.role);
    expect(_.isEqual(mine, _.groupBy(users, "role"))).toBe(true);
  });

  it("groupBy fonctionne aussi sur d'autres données", () => {
    const words = ["un", "deux", "trois", "dix"];
    expect(_.isEqual(groupBy(words, (w) => w.length), _.groupBy(words, (w) => w.length))).toBe(true);
  });

  it("search débouncée : 6 appels donnent 2 exécutions", () => {
    vi.useFakeTimers();
    const log = vi.fn();
    const search = createSearch(log);
    for (const q of ["a", "ab", "abc", "abcd", "abcde"]) search(q);
    vi.advanceTimersByTime(500);
    search("dernier");
    vi.advanceTimersByTime(500);
    expect(log).toHaveBeenCalledTimes(2);
    expect(log).toHaveBeenNthCalledWith(1, "abcde");
    expect(log).toHaveBeenNthCalledWith(2, "dernier");
  });
});
