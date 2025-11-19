const add = require("../src/app/sumWithParams.js");
test("Sum with Params", () => {
    expect(add(2,3)).not.toBe(3);
});