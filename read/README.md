# The part of Kairos that reads pictures

Kairos fetches these files the first time someone makes a pie from a screenshot. They run on that person's device, so the picture never leaves it.

- `reader.js` and `core.gz`: [Tesseract.js core](https://github.com/naptha/tesseract.js-core) 7.0.0, built from [Tesseract](https://github.com/tesseract-ocr/tesseract). Kairos's own lines are at the end of `reader.js`.
- `eng.gz`: [Tesseract's data for English](https://github.com/tesseract-ocr/tessdata_best).

All of it is under the Apache License 2.0, in `LICENSE`.

Kairos checks each file against a fingerprint built into its page, so never change a file here. Put a new one under a new name.
