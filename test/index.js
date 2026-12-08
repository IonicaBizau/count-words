const tester = require("tester")
    , countWords = require("../lib")
    ;

tester.describe("count words", test => {
    test.should("count words case sensitive", () => {
        test.expect(countWords("Home, sweet, home!")).toEqual({
            Home: 1
          , sweet: 1
          , home: 1
        });
    });
    test.should("count words case insensitive", () => {
        test.expect(countWords("Home, sweet, home!", true)).toEqual({
            home: 2
          , sweet: 1
        });
    });
    test.should("count words which are object prototype properties", () => {
        const counts = countWords("prototype __proto__ constructor toString __proto__ constructor")
        test.expect(Object.keys(counts)).toEqual(["prototype", "__proto__", "constructor", "toString"]);
        test.expect(counts.prototype).toBe(1);
        test.expect(counts.__proto__).toBe(2);
        test.expect(counts.constructor).toBe(2);
        test.expect(counts.toString).toBe(1);
        test.expect(Object.getPrototypeOf(counts)).toBe(Object.prototype);
    });
    test.should("count hyphenated words as one word when requested", () => {
        test.expect(countWords("X-Men, x-men and men", true, ["-"])).toEqual({
            "x-men": 2
          , and: 1
          , men: 1
        });
        test.expect(countWords("X-Men and men", false)).toEqual({
            X: 1
          , Men: 1
          , and: 1
          , men: 1
        });
    });
    test.should("support multiple additional word characters", () => {
        test.expect(countWords("X-Men's movie", false, ["'", "-"])).toEqual({
            "X-Men's": 1
          , movie: 1
        });
    });
});
