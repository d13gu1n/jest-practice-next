const returnObjName = require("../src/app/name.js");
test("Return Name inside an Object", () => {
    expect(returnObjName()).toEqual({ name: "Dieguin" });
});