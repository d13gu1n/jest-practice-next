const fetchData = require("../src/app/salutation.js");
test("Return a salutation from Rebecca to Sebi", (done) => {
    function callback(data) {
        try {
                expect(data).toBe("Hello Sebi");
                done();
            }
            catch (err) {
            done(err);
        }
    }
    fetchData(callback);
});