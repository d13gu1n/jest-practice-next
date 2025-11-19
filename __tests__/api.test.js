const API = require("../src/app/api.js");

jest.mock("../src/app/api.js");

test("mocked fetchDataFromAPI returns mocked data", () => {
    API.mockReturnValue("Mocked data");
    const data = API();
    expect(data).toBe("Mocked data");
});