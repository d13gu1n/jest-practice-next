const fetchData = require("../src/app/fetchD.js");

test("fetches data successfully", async () => {
    const data = await fetchData();
    expect(data).toBe("Data loaded");
});