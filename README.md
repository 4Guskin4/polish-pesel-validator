# PESEL validator and decoder

Validate a PESEL and read the date of birth and sex it contains.

## Background

A PESEL packs a date of birth, a serial number, the sex and a check digit into eleven digits. The month field carries the century in an offset, which is the part people get wrong. Decoding it lets you cross-check the number against the date of birth on a form or an ID card.

## Example

```js
import { validatePesel } from "./src/index.js";

const result = validatePesel("44051401359");
console.log(result);
```

Result:

```json
{
  "valid": true,
  "reason": null,
  "birth_date": "1944-05-14",
  "sex": "M"
}
```

Or from the command line:

```bash
node bin/cli.js '44051401359'
```

## Install and run

Needs Node 18 or newer, no dependencies. From the repository folder:

```bash
cd polish-pesel-validator
npm test
```

## API

- `validatePesel(value)`

## Details

- Requires exactly 11 digits.
- Computes the check digit with the weights 1-3-7-9 repeated, as (10 - sum mod 10) mod 10.
- Reads the century from the month offset: 1-12 is 1900s, 21-32 is 2000s, 41-52 is 2100s, 61-72 is 2200s and 81-92 is 1800s.
- The tenth digit gives the sex: odd for men, even for women.

## Caveats

- Only the structure is checked. The calendar date is validated, but not whether the number was issued.
- A PESEL is a personal identifier: keep it out of logs.

## Development

`node --test` runs the test suite. Every case is a small input and the output it must produce, kept in `test/cases.json`.

## Production use

To connect a PESEL to a real person during onboarding, FaceOnLive's ID document recognition and liveness detection SDKs handle the document and the selfie.

[FaceOnLive](https://faceonlive.com) · [GitHub](https://github.com/FaceOnLive)

## License

MIT, see [LICENSE](LICENSE).
