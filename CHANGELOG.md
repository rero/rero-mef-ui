# Changelog

## [22.0.0](https://github.com/rero/rero-mef-ui/compare/v21.1.0...v22.0.0) (2026-12-10)

### ⚠ BREAKING CHANGES

* **angular:** upgrade to angular 22

### Features

* **error:** show an error page if the API is down ([9c4ea5a](https://github.com/rero/rero-mef-ui/commit/9c4ea5a3851e8f0590903cafffb9bbc1de5a5c78))

### Miscellaneous Chores

* **angular:** upgrade to angular 22 ([3b9c804](https://github.com/rero/rero-mef-ui/commit/3b9c8048b30fda2aca0cf86ef4018e6d2fe7fa09))

## [21.1.0](https://github.com/rero/rero-mef-ui/compare/v21.0.1...v21.1.0) (2026-11-03)

### Features

* **footer:** show the UI and backend versions ([98cd174](https://github.com/rero/rero-mef-ui/commit/98cd174ff8762fd78a2db306fa8674aa94572dd8))

## [21.0.1](https://github.com/rero/rero-mef-ui/compare/v21.0.0...v21.0.1) (2026-11-03)

### Bug Fixes

* **search:** sort by relevance without query ([27d1f0a](https://github.com/rero/rero-mef-ui/commit/27d1f0a8d44933f971ae35207fa334d0b1e8f8d4))

## 21.0.0 (2026-11-03)

### Features

* add source comparison and design tweaks ([075b2fe](https://github.com/rero/rero-mef-ui/commit/075b2fee50ecdf2627873e0835ff4af24116b8f9))
* **detail:** show how the sources are linked ([14de5d2](https://github.com/rero/rero-mef-ui/commit/14de5d2099c5d14ab3772802bc6aef859efb7f65))
* **detail:** show match identifiers and conflicts ([4f880db](https://github.com/rero/rero-mef-ui/commit/4f880db7beb8d71269f4312b29c79ea861c61066))
* **error:** redesign the error page ([f6328f1](https://github.com/rero/rero-mef-ui/commit/f6328f1a9880133c857e0a5af1a2c5ad4246951d))
* first version of the MEF UI ([2b29ef1](https://github.com/rero/rero-mef-ui/commit/2b29ef1d0fe2ea2a6d0142e68b7bb2d4b0253a92))
* replace the white dot of the MEF logo ([7a2be2c](https://github.com/rero/rero-mef-ui/commit/7a2be2c62669b864aafb93dc2631dc4f416cf2a1))
* use the MEF logo as favicon ([ffdcc07](https://github.com/rero/rero-mef-ui/commit/ffdcc0750eff27cc6e7ba4d37fc2d4fe3fcc48db))

### Bug Fixes

* **docker:** build the image without the patches ([04b7e26](https://github.com/rero/rero-mef-ui/commit/04b7e2640fd39b520ecaf45926fbb4c54b69353b))
* **linking:** align the concept rules with MEF ([cd2f858](https://github.com/rero/rero-mef-ui/commit/cd2f8588c29e91ad91f4b31929b4223e701e4557))
* **menu:** open the API dropdown towards the left ([df35a7a](https://github.com/rero/rero-mef-ui/commit/df35a7adfd53ef925f2f2af6fe4e4081b70c1058))
* **search:** percent-encode the API query strings ([ac26e0a](https://github.com/rero/rero-mef-ui/commit/ac26e0aa689fff0e5e923645ad6a93114162d69b))
* **search:** redirect the entity searches to MEF ([ba090a9](https://github.com/rero/rero-mef-ui/commit/ba090a9ae532f22fc0806faff547ab03521cd88b))
* **ssr:** trust the headers of the reverse proxies ([5d7b05c](https://github.com/rero/rero-mef-ui/commit/5d7b05caac95a81f91eb64350031f40802162af6))
