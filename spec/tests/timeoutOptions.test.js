const { describe, it, test } = require("node:test");

describe("suite with options", { timeout: 5000 }, () => {
  it("it with options", { timeout: 5000 }, () => {});
  test("test with options", { timeout: 5000 }, () => {});
});
