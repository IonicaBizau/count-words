const worder = require("worder");

/**
 * countWords
 * Count how many times a word appears in the input string.
 *
 * @name countWords
 * @function
 * @param {String} input The input string.
 * @param {Boolean} caseInsensitive If `true`, the output will be case insensitive.
 * @param {Array} additionalWordCharacters Additional characters which are
 * accepted as part of a word (e.g. `["-"]` to count `X-Men` as one word).
 * Default: `[]`.
 * @return {Object} An object containing the keys as words and the values as
 * counts (how many times they appear in the input string).
 */
module.exports = function countWords(input, caseInsensitive, additionalWordCharacters) {
    if (caseInsensitive) {
        return countWords(input.toLowerCase(), false, additionalWordCharacters);
    }

    // Escape the characters which are special inside of a regex character class
    var extraChars = (additionalWordCharacters || []).map(c => String(c).replace(/[\]\\^-]/g, "\\$&"))
      , words = worder(input, extraChars)
      , wordCount = {}
      ;

    words.forEach(c => {
        // Define the property explicitly, so words like "__proto__" or
        // "constructor" are counted as own properties too
        if (!Object.prototype.hasOwnProperty.call(wordCount, c)) {
            Object.defineProperty(wordCount, c, {
                value: 0
              , writable: true
              , enumerable: true
              , configurable: true
            });
        }
        wordCount[c]++;
    });

    return wordCount;
};
