## Documentation

You can see below the API reference of this module.

### `countWords(input, caseInsensitive, additionalWordCharacters)` <sup><small><kbd>function</kbd></small></sup>

Count how many times a word appears in the input string.

#### Params
- **String** `input`: The input string.
- **Boolean** `caseInsensitive`: If `true`, the output will be case insensitive.
- **Array** `additionalWordCharacters`: Additional characters which are accepted as part of a word (e.g. `["-"]` to count `X-Men` as one word). Default: `[]`.

#### Return
- **Object** An object containing the keys as words and the values as counts (how many times they appear in the input string).

