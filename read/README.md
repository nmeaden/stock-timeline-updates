# The parts of Kairos that read pictures and find shares

Kairos fetches the first three files when someone makes a pie from a screenshot. They run on that person's device, so the picture never leaves it.
It fetches the list of names when someone adds a share, and searches it on the device, so what they type isn't sent anywhere.

- `reader.js` and `core.gz`: [Tesseract.js core](https://github.com/naptha/tesseract.js-core) 7.0.0, built from [Tesseract](https://github.com/tesseract-ocr/tesseract). Kairos's own lines are at the end of `reader.js`.
- `eng.gz`: [Tesseract's data for English](https://github.com/tesseract-ocr/tessdata_best).

All three are under the Apache License 2.0, in `LICENSE`.

- `names-2027-01.gz`: the names, codes and ISINs of shares and funds on the main markets, taken from [FinanceDatabase](https://github.com/JerBouma/FinanceDatabase) by Jeroen Bouma under the MIT License, in `LICENSE-names`.

Kairos checks each file against a fingerprint built into its page, so never change a file here. Put a new one under a new name.
