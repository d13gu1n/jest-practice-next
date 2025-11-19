const add = require("../src/app/sum.js");
test("first test", () => {
    expect(add()).toBe(5)
});