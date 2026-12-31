# Changelog

All notable changes to this project will be documented in this file. See [standard-version](https://github.com/conventional-changelog/standard-version) for commit guidelines.

### 6.0.3 (2026-12-31)

### 6.0.2 (2026-12-29)

### 6.0.1 (2026-12-28)

## 6.0.0 (2026-12-26)


### ⚠ BREAKING CHANGES

* Node.js 22.12 or later is required, to load an ES module
with require. The message of a failed Slack or Telegram request changes.

Co-Authored-By: Claude Opus 5.6 <noreply@anthropic.com>

* fix: keep webhook and token out of invalid URL errors

A redirect to an invalid location, or a webhook that does not parse, left
the URL on the error as input and cause.

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

* test: lock the message redaction edges

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

* build!: require Node.js 22.13

Node.js 22.12 prints an ExperimentalWarning when got 16 is loaded with require.

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

* fix: keep the response body out of parse error messages

The JSON parser quotes the body in its message, so a body that echoes the
token put it back on the error.

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

* test: quote the token in an invalid body

Co-Authored-By: Claude Sonnet 5.6 <noreply@anthropic.com>

### Features

* move to got 16 ([#358](https://github.com/kikobeats/tom-microservice/issues/358)) ([62c216c](https://github.com/kikobeats/tom-microservice/commit/62c216cdd9af844e0def600710c230c7ade2ed64))

### 5.0.1 (2026-12-15)

## 5.0.0 (2026-12-14)


### ⚠ BREAKING CHANGES

* **deps:** Node.js 22 or newer is required.

### build

* **deps:** bump helmet to 9 and require Node 22 ([#357](https://github.com/kikobeats/tom-microservice/issues/357)) ([25c719c](https://github.com/kikobeats/tom-microservice/commit/25c719cb3ef84fb3eed4533da7520def96025892)), closes [#355](https://github.com/kikobeats/tom-microservice/issues/355)

### 4.0.1 (2026-12-14)

## 4.0.0 (2026-12-01)


### ⚠ BREAKING CHANGES

* **payment:** payment:session and payment:update are removed, along
with their /payment/session and /payment/update routes.

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

* docs: describe tom by what it still does

Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>

* docs(payment): remove the checkout screenshot for the deleted session command

* **payment:** remove the session and update commands ([#353](https://github.com/kikobeats/tom-microservice/issues/353)) ([d82daa5](https://github.com/kikobeats/tom-microservice/commit/d82daa58a6c42adc2b0149140f96cd2cb12a5476))

### 3.10.26 (2026-11-19)

### 3.10.25 (2026-11-18)

### 3.10.24 (2026-11-16)

### 3.10.23 (2026-11-11)

### 3.10.22 (2026-11-11)

### 3.10.21 (2026-11-06)

### 3.10.20 (2026-11-02)

### 3.10.19 (2026-10-26)

### 3.10.18 (2026-10-16)

### 3.10.17 (2026-10-15)

### 3.10.16 (2026-10-05)

### 3.10.15 (2026-09-08)

### 3.10.14 (2026-09-05)

### 3.10.13 (2026-08-31)

### 3.10.12 (2026-08-09)

### 3.10.11 (2026-08-03)

### 3.10.10 (2026-08-03)

### 3.10.9 (2026-07-30)

### 3.10.8 (2026-07-30)

### 3.10.7 (2026-07-14)

### 3.10.6 (2026-07-13)

### 3.10.5 (2026-06-19)

### 3.10.4 (2026-06-15)

### 3.10.3 (2026-06-06)

### 3.10.2 (2026-06-05)


### Bug Fixes

* **test:** use teardown to close servers in route tests ([b8884ed](https://github.com/kikobeats/tom-microservice/commit/b8884ed5902431fe5134a0ad437a67f5cbf5b1c7))

### 3.10.1 (2026-06-05)


### Bug Fixes

* **test:** delete test product after lookup key test ([de7ccb0](https://github.com/kikobeats/tom-microservice/commit/de7ccb01b54aea9cfecfbf4104108bbd66cc94de))
* **test:** transfer lookup key to avoid collision on repeated CI runs ([3db27ec](https://github.com/kikobeats/tom-microservice/commit/3db27ecf72eeefffa695e587e15e2f5cdf0541c3))

## 3.10.0 (2026-06-05)


### Features

* enable adaptive pricing ([#327](https://github.com/kikobeats/tom-microservice/issues/327)) ([b46142e](https://github.com/kikobeats/tom-microservice/commit/b46142e2f3a3130b99e2772c400ff875ec3f9a53))

### 3.9.50 (2026-05-22)

### 3.9.49 (2026-05-22)

### 3.9.48 (2026-04-13)

### 3.9.47 (2026-04-03)

### 3.9.46 (2026-04-03)

### 3.9.45 (2026-03-27)

### 3.9.44 (2026-03-18)

### 3.9.43 (2026-02-05)

### 3.9.42 (2026-02-05)

### 3.9.41 (2025-12-29)

### 3.9.40 (2025-11-23)

### 3.9.39 (2025-11-23)

### 3.9.38 (2025-11-21)

### 3.9.37 (2025-10-14)

### 3.9.36 (2025-10-01)

### 3.9.35 (2025-10-01)

### 3.9.34 (2025-08-13)

### 3.9.33 (2025-08-02)

### 3.9.32 (2025-08-01)

### 3.9.31 (2025-06-02)

### 3.9.30 (2025-05-05)

### 3.9.29 (2025-04-02)

### 3.9.28 (2025-03-18)

### 3.9.27 (2025-01-30)

### 3.9.26 (2024-11-21)

### 3.9.25 (2024-10-15)

### 3.9.24 (2024-10-08)

### 3.9.23 (2024-10-05)

### 3.9.22 (2024-09-30)

### 3.9.21 (2024-09-17)

### 3.9.20 (2024-09-03)

### 3.9.19 (2024-08-07)


### Bug Fixes

* add contributors script ([c1f56e7](https://github.com/kikobeats/tom-microservice/commit/c1f56e77966ba340548adb8b7e56b5121574f64a))

### 3.9.18 (2024-08-07)

### 3.9.17 (2024-08-06)

### 3.9.16 (2024-07-11)

### 3.9.15 (2024-07-11)

### 3.9.14 (2024-05-09)

### 3.9.13 (2024-04-11)

### 3.9.12 (2024-04-04)

### 3.9.11 (2024-02-09)

### 3.9.10 (2024-01-15)

### 3.9.9 (2023-11-08)

### 3.9.8 (2023-11-08)

### 3.9.7 (2023-10-24)

### 3.9.6 (2023-10-17)

### 3.9.5 (2023-10-17)

### 3.9.4 (2023-10-17)

### 3.9.3 (2023-10-08)

### 3.9.2 (2023-10-08)

### 3.9.1 (2023-09-05)

## 3.9.0 (2023-08-27)


### Features

* accept apiKey as query parameter ([#259](https://github.com/kikobeats/tom-microservice/issues/259)) ([7783616](https://github.com/kikobeats/tom-microservice/commit/778361630bdd697f666d82c69cd39e203c841e07))

## 3.8.0 (2023-08-27)


### Features

* be possible to extend router ([#258](https://github.com/kikobeats/tom-microservice/issues/258)) ([dded20b](https://github.com/kikobeats/tom-microservice/commit/dded20bef1794d2527e1713af5b7e23769eadabb))

### 3.7.1 (2023-08-19)


### Bug Fixes

* **stripe:** remove old cards ([#256](https://github.com/kikobeats/tom-microservice/issues/256)) ([44fc314](https://github.com/kikobeats/tom-microservice/commit/44fc31458347d4bbb401e6ab4ad18b45c46d8a4e))

## 3.7.0 (2023-08-19)


### Features

* upgrade stripe ([#255](https://github.com/kikobeats/tom-microservice/issues/255)) ([6ff3038](https://github.com/kikobeats/tom-microservice/commit/6ff3038b4046a9c814823b9d0eecff29438931ba))

## 3.6.0 (2023-08-19)


### Features

* remove Twitter integration ([#254](https://github.com/kikobeats/tom-microservice/issues/254)) ([423aa40](https://github.com/kikobeats/tom-microservice/commit/423aa40a5836abe56049c2d01682d1d53edae47b))

### 3.5.7 (2023-05-17)

### 3.5.6 (2023-05-15)

### 3.5.5 (2023-05-08)

### 3.5.4 (2023-05-01)

### 3.5.3 (2023-04-22)


### Bug Fixes

* body as buffer when for stripe webhook ([#245](https://github.com/kikobeats/tom-microservice/issues/245)) ([1c59e6b](https://github.com/kikobeats/tom-microservice/commit/1c59e6bfb6782cb549b08253c57f2a5c04a7aacd))

### 3.5.2 (2023-04-22)


### Bug Fixes

* exclude some paths to be authenticated ([#244](https://github.com/kikobeats/tom-microservice/issues/244)) ([78a976d](https://github.com/kikobeats/tom-microservice/commit/78a976d6d1b049bcc7d6cfaaf47061d8af81d003))

### 3.5.1 (2023-04-10)


### Bug Fixes

* don't setup default_source ([#243](https://github.com/kikobeats/tom-microservice/issues/243)) ([04f7e91](https://github.com/kikobeats/tom-microservice/commit/04f7e91df426c3405ce54efa8ce2d0ce1d20c45f))

## 3.5.0 (2023-04-10)


### Features

* **payment/update:** use 3d secure flow ([#242](https://github.com/kikobeats/tom-microservice/issues/242)) ([66deb9e](https://github.com/kikobeats/tom-microservice/commit/66deb9ec7a1b93bdad5221503eb2cb1ac099e88b))

### 3.4.9 (2023-04-10)

### 3.4.8 (2023-04-07)

### 3.4.7 (2023-02-25)

### 3.4.6 (2023-02-24)


### Bug Fixes

* status code as last parameter ([b2adc0e](https://github.com/kikobeats/tom-microservice/commit/b2adc0e2aa28b1fa365dd02796598c5936f7d857))

### 3.4.5 (2023-02-24)


### Bug Fixes

* don't use res.status ([4222ac5](https://github.com/kikobeats/tom-microservice/commit/4222ac514dea41b0301a869cc44bac4cf102fafd))

### 3.4.4 (2023-02-23)

### 3.4.3 (2023-02-23)

### 3.4.2 (2023-02-22)

### 3.4.1 (2023-02-22)

## [3.4.0](https://github.com/kikobeats/tom-microservice/compare/v3.3.7...v3.4.0) (2023-02-21)


### Features

* remove express ([e93798a](https://github.com/kikobeats/tom-microservice/commit/e93798a518debb0bd0e81bfbba6b88c8a65458c0))

### [3.3.7](https://github.com/kikobeats/tom-microservice/compare/v3.3.5...v3.3.7) (2023-02-08)

### 3.3.6 (2023-01-13)

### 3.3.5 (2022-11-17)

### 3.3.4 (2022-10-23)

### 3.3.3 (2022-09-29)

### 3.3.2 (2022-08-29)

### 3.3.1 (2022-08-26)

## [3.3.0](https://github.com/kikobeats/tom-microservice/compare/v3.3.0-0...v3.3.0) (2022-08-12)

## [3.3.0-0](https://github.com/kikobeats/tom-microservice/compare/v3.2.41...v3.3.0-0) (2022-08-12)


### Features

* add tax collection ([6f76817](https://github.com/kikobeats/tom-microservice/commit/6f76817c9d0aa4828ebd53b20791533b60928b91))

### 3.2.41 (2022-08-12)

### 3.2.40 (2022-08-09)

### 3.2.39 (2022-08-04)

### 3.2.38 (2022-07-07)

### [3.2.37](https://github.com/kikobeats/tom-microservice/compare/v3.2.36...v3.2.37) (2022-07-01)

### 3.2.36 (2022-06-01)

### 3.2.35 (2022-05-18)

### 3.2.34 (2022-05-10)


### Bug Fixes

* warning ([51fbca6](https://github.com/kikobeats/tom-microservice/commit/51fbca63c2be808c1fce27069f602e8714164ca3))

### 3.2.33 (2022-05-10)

### 3.2.32 (2022-05-10)

### 3.2.31 (2022-05-02)

### 3.2.30 (2022-04-26)

### 3.2.29 (2022-04-15)

### 3.2.28 (2022-04-14)

### 3.2.27 (2022-04-04)

### 3.2.26 (2022-03-23)

### 3.2.25 (2022-03-02)

### 3.2.24 (2022-02-25)

### 3.2.23 (2022-02-02)

### 3.2.22 (2022-01-21)

### [3.2.21](https://github.com/kikobeats/tom-microservice/compare/v3.2.20...v3.2.21) (2022-01-21)


### Bug Fixes

* fallback empty object ([dc0fb80](https://github.com/kikobeats/tom-microservice/commit/dc0fb80348c85b6445ea63f7e7b3628221268c54))

### 3.2.20 (2022-01-03)

### 3.2.19 (2021-12-01)


### Bug Fixes

* pass cwd to joycon ([d46f347](https://github.com/kikobeats/tom-microservice/commit/d46f3477c737b7ceb436cea0a73c9b3a4eff83ed))

### 3.2.18 (2021-12-01)

### 3.2.17 (2021-11-22)

### 3.2.16 (2021-11-07)

### 3.2.15 (2021-10-13)

### 3.2.14 (2021-10-13)

### 3.2.13 (2021-10-12)

### 3.2.12 (2021-09-23)

### 3.2.11 (2021-09-13)

### [3.2.10](https://github.com/kikobeats/tom-microservice/compare/v3.2.9...v3.2.10) (2021-07-19)

### 3.2.9 (2021-07-05)

### 3.2.8 (2021-07-05)

### 3.2.7 (2021-07-05)

### [3.2.6](https://github.com/kikobeats/tom-microservice/compare/v3.2.5...v3.2.6) (2021-06-25)

### [3.2.5](https://github.com/kikobeats/tom-microservice/compare/v3.2.4...v3.2.5) (2021-05-31)

### [3.2.4](https://github.com/kikobeats/tom-microservice/compare/v3.2.3...v3.2.4) (2021-05-18)

### [3.2.3](https://github.com/kikobeats/tom-microservice/compare/v3.2.2...v3.2.3) (2021-04-15)

### [3.2.2](https://github.com/kikobeats/tom-microservice/compare/v3.2.1...v3.2.2) (2021-03-29)

### [3.2.1](https://github.com/kikobeats/tom-microservice/compare/v3.2.0...v3.2.1) (2021-03-08)

## [3.2.0](https://github.com/kikobeats/tom-microservice/compare/v3.1.21...v3.2.0) (2021-03-05)


### Features

* avoid to use geolocation api ([0d93af1](https://github.com/kikobeats/tom-microservice/commit/0d93af1e66182c08ba806a71cf781b28b0e31050))


### Bug Fixes

* wait promise ([ec6ca46](https://github.com/kikobeats/tom-microservice/commit/ec6ca46452cca14ca9a3f5131699070c52bffb06))

### [3.1.21](https://github.com/kikobeats/tom-microservice/compare/v3.1.20...v3.1.21) (2021-02-26)

### [3.1.20](https://github.com/kikobeats/tom-microservice/compare/v3.1.19...v3.1.20) (2021-02-16)

### [3.1.19](https://github.com/kikobeats/tom-microservice/compare/v3.1.18...v3.1.19) (2021-01-25)

### [3.1.18](https://github.com/kikobeats/tom-microservice/compare/v3.1.17...v3.1.18) (2021-01-18)

### [3.1.17](https://github.com/kikobeats/tom-microservice/compare/v3.1.16...v3.1.17) (2021-01-04)


### Bug Fixes

* ensure to set the new credit card as default ([122ad3c](https://github.com/kikobeats/tom-microservice/commit/122ad3c58ae6cdadec7abc1bd0eceb757d3aaff0))

### [3.1.16](https://github.com/kikobeats/tom-microservice/compare/v3.1.15...v3.1.16) (2021-01-04)

### [3.1.15](https://github.com/kikobeats/tom-microservice/compare/v3.1.14...v3.1.15) (2020-12-30)

### [3.1.14](https://github.com/kikobeats/tom-microservice/compare/v3.1.13...v3.1.14) (2020-12-28)

### [3.1.13](https://github.com/kikobeats/tom-microservice/compare/v3.1.12...v3.1.13) (2020-12-25)

### [3.1.12](https://github.com/kikobeats/tom-microservice/compare/v3.1.11...v3.1.12) (2020-12-19)

### [3.1.11](https://github.com/kikobeats/tom-microservice/compare/v3.1.10...v3.1.11) (2020-12-14)

### [3.1.10](https://github.com/kikobeats/tom-microservice/compare/v3.1.9...v3.1.10) (2020-11-30)

### [3.1.9](https://github.com/kikobeats/tom-microservice/compare/v3.1.8...v3.1.9) (2020-11-27)

### [3.1.8](https://github.com/kikobeats/tom-microservice/compare/v3.1.7...v3.1.8) (2020-11-02)

### [3.1.7](https://github.com/kikobeats/tom-microservice/compare/v3.1.6...v3.1.7) (2020-10-31)

### [3.1.6](https://github.com/kikobeats/tom-microservice/compare/v3.1.5...v3.1.6) (2020-10-30)

### [3.1.5](https://github.com/kikobeats/tom-microservice/compare/v3.1.4...v3.1.5) (2020-10-30)

### [3.1.4](https://github.com/kikobeats/tom-microservice/compare/v3.1.3...v3.1.4) (2020-10-25)


### Bug Fixes

* ensure to compile template properly ([0ad169b](https://github.com/kikobeats/tom-microservice/commit/0ad169bd9fd5605b5950cc3876af0f5672b10011))

### [3.1.3](https://github.com/kikobeats/tom-microservice/compare/v3.1.2...v3.1.3) (2020-10-25)

### [3.1.2](https://github.com/kikobeats/tom-microservice/compare/v3.1.1...v3.1.2) (2020-10-22)


### Bug Fixes

* remove condition ([cdf23fe](https://github.com/kikobeats/tom-microservice/commit/cdf23fedb69c5f1450f692cd249f4d479cf418ce))

### [3.1.1](https://github.com/kikobeats/tom-microservice/compare/v3.1.0...v3.1.1) (2020-10-21)

## [3.1.0](https://github.com/kikobeats/tom-microservice/compare/v3.0.1...v3.1.0) (2020-10-09)


### Features

* support taxes strategies ([231e2c9](https://github.com/kikobeats/tom-microservice/commit/231e2c966e7507654733b8de01342336385a62f1))

### [3.0.1](https://github.com/kikobeats/tom-microservice/compare/v3.0.0...v3.0.1) (2020-10-03)


### Bug Fixes

* ensure to collect plan id from session ([614ff4c](https://github.com/kikobeats/tom-microservice/commit/614ff4cee7725d640d0182acfd150b60ed24bf88))

## [3.0.0](https://github.com/kikobeats/tom-microservice/compare/v2.11.0...v3.0.0) (2020-10-01)

## [2.11.0](https://github.com/kikobeats/tom-microservice/compare/v2.10.0...v2.11.0) (2020-09-30)


### Features

* associate a tax rate with subscriptions ([0c04eff](https://github.com/kikobeats/tom-microservice/commit/0c04eff7509ac191c5b8d96035c0a16b96e79b9a))


### Bug Fixes

* apply tax rate if is possible ([e600bad](https://github.com/kikobeats/tom-microservice/commit/e600bad606be0061c026783cd3d2277f8a5655a0))

## [2.10.0](https://github.com/kikobeats/tom-microservice/compare/v2.9.37...v2.10.0) (2020-09-30)


### Features

* update stripe version to 2020-08-27 ([d92dd7d](https://github.com/kikobeats/tom-microservice/commit/d92dd7d255a129dab94dfeba29627f97f94db5f0))

### [2.9.37](https://github.com/kikobeats/tom-microservice/compare/v2.9.36...v2.9.37) (2020-09-30)

### [2.9.36](https://github.com/kikobeats/tom-microservice/compare/v2.9.35...v2.9.36) (2020-09-28)

### [2.9.35](https://github.com/kikobeats/tom-microservice/compare/v2.9.34...v2.9.35) (2020-09-20)

### [2.9.34](https://github.com/kikobeats/tom-microservice/compare/v2.9.33...v2.9.34) (2020-09-06)

### [2.9.33](https://github.com/kikobeats/tom-microservice/compare/v2.9.32...v2.9.33) (2020-08-17)

### [2.9.32](https://github.com/kikobeats/tom-microservice/compare/v2.9.31...v2.9.32) (2020-08-11)

### [2.9.31](https://github.com/kikobeats/tom-microservice/compare/v2.9.30...v2.9.31) (2020-08-08)

### [2.9.30](https://github.com/kikobeats/tom-microservice/compare/v2.9.29...v2.9.30) (2020-08-02)

### [2.9.29](https://github.com/kikobeats/tom-microservice/compare/v2.9.28...v2.9.29) (2020-07-17)

### [2.9.28](https://github.com/kikobeats/tom-microservice/compare/v2.9.27...v2.9.28) (2020-07-08)

### [2.9.27](https://github.com/kikobeats/tom-microservice/compare/v2.9.26...v2.9.27) (2020-06-15)

### [2.9.26](https://github.com/kikobeats/tom-microservice/compare/v2.9.25...v2.9.26) (2020-06-09)

### [2.9.25](https://github.com/kikobeats/tom-microservice/compare/v2.9.24...v2.9.25) (2020-06-08)

### [2.9.24](https://github.com/kikobeats/tom-microservice/compare/v2.9.23...v2.9.24) (2020-06-01)

### [2.9.23](https://github.com/kikobeats/tom-microservice/compare/v2.9.22...v2.9.23) (2020-05-19)

### [2.9.22](https://github.com/kikobeats/tom-microservice/compare/v2.9.21...v2.9.22) (2020-05-18)

### [2.9.21](https://github.com/kikobeats/tom-microservice/compare/v2.9.20...v2.9.21) (2020-05-12)

### [2.9.20](https://github.com/kikobeats/tom-microservice/compare/v2.9.19...v2.9.20) (2020-05-07)

### [2.9.19](https://github.com/kikobeats/tom-microservice/compare/v2.9.18...v2.9.19) (2020-05-04)

### [2.9.18](https://github.com/kikobeats/tom-microservice/compare/v2.9.17...v2.9.18) (2020-04-28)

### [2.9.17](https://github.com/kikobeats/tom-microservice/compare/v2.9.16...v2.9.17) (2020-04-21)

### [2.9.16](https://github.com/kikobeats/tom-microservice/compare/v2.9.15...v2.9.16) (2020-04-13)

### [2.9.15](https://github.com/kikobeats/tom-microservice/compare/v2.9.14...v2.9.15) (2020-04-13)

### [2.9.14](https://github.com/kikobeats/tom-microservice/compare/v2.9.13...v2.9.14) (2020-04-03)

### [2.9.13](https://github.com/kikobeats/tom-microservice/compare/v2.9.12...v2.9.13) (2020-04-02)

### [2.9.12](https://github.com/kikobeats/tom-microservice/compare/v2.9.11...v2.9.12) (2020-03-27)

### [2.9.11](https://github.com/kikobeats/tom-microservice/compare/v2.9.10...v2.9.11) (2020-03-25)

### [2.9.10](https://github.com/kikobeats/tom-microservice/compare/v2.9.9...v2.9.10) (2020-03-20)

### [2.9.9](https://github.com/kikobeats/tom-microservice/compare/v2.9.8...v2.9.9) (2020-03-12)

### [2.9.8](https://github.com/kikobeats/tom-microservice/compare/v2.9.7...v2.9.8) (2020-03-11)

### [2.9.7](https://github.com/kikobeats/tom-microservice/compare/v2.9.6...v2.9.7) (2020-02-24)

### [2.9.6](https://github.com/kikobeats/tom-microservice/compare/v2.9.5...v2.9.6) (2020-02-22)

### [2.9.5](https://github.com/kikobeats/tom-microservice/compare/v2.9.4...v2.9.5) (2020-02-21)

### [2.9.4](https://github.com/kikobeats/tom-microservice/compare/v2.9.3...v2.9.4) (2020-02-18)

### [2.9.3](https://github.com/kikobeats/tom-microservice/compare/v2.9.2...v2.9.3) (2020-02-14)

### [2.9.2](https://github.com/kikobeats/tom-microservice/compare/v2.9.1...v2.9.2) (2020-02-13)

### [2.9.1](https://github.com/kikobeats/tom-microservice/compare/v2.9.0...v2.9.1) (2020-02-07)

## [2.9.0](https://github.com/kikobeats/tom-microservice/compare/v2.8.0...v2.9.0) (2020-01-31)


### Features

* update dependencies ([ec22701](https://github.com/kikobeats/tom-microservice/commit/ec227015b36a26d466c767cc88a7b73b25d28395))

## [2.8.0](https://github.com/kikobeats/tom-microservice/compare/v2.7.14...v2.8.0) (2020-01-21)

### [2.7.14](https://github.com/kikobeats/tom-microservice/compare/v2.7.13...v2.7.14) (2019-09-23)


### Bug Fixes

* get customer under best effort ([36b3a38](https://github.com/kikobeats/tom-microservice/commit/36b3a38))

### [2.7.13](https://github.com/kikobeats/tom-microservice/compare/v2.7.12...v2.7.13) (2019-09-23)

### [2.7.12](https://github.com/kikobeats/tom-microservice/compare/v2.7.11...v2.7.12) (2019-09-10)

### [2.7.11](https://github.com/kikobeats/tom-microservice/compare/v2.7.10...v2.7.11) (2019-09-07)

### [2.7.10](https://github.com/kikobeats/tom-microservice/compare/v2.7.9...v2.7.10) (2019-09-05)


### Bug Fixes

* ensure resolve values ([7e87cbd](https://github.com/kikobeats/tom-microservice/commit/7e87cbd))

### [2.7.9](https://github.com/kikobeats/tom-microservice/compare/v2.7.8...v2.7.9) (2019-09-05)

### [2.7.8](https://github.com/kikobeats/tom-microservice/compare/v2.7.7...v2.7.8) (2019-09-05)

### [2.7.7](https://github.com/kikobeats/tom-microservice/compare/v2.7.6...v2.7.7) (2019-09-04)

### [2.7.6](https://github.com/kikobeats/tom-microservice/compare/v2.7.5...v2.7.6) (2019-09-04)

### [2.7.5](https://github.com/kikobeats/tom-microservice/compare/v2.7.4...v2.7.5) (2019-09-04)

### [2.7.4](https://github.com/kikobeats/tom-microservice/compare/v2.7.3...v2.7.4) (2019-09-02)


### Bug Fixes

* linter ([40e9638](https://github.com/kikobeats/tom-microservice/commit/40e9638))

### [2.7.3](https://github.com/kikobeats/tom-microservice/compare/v2.7.1...v2.7.3) (2019-09-02)


### Bug Fixes

* typo ([06e8c1d](https://github.com/kikobeats/tom-microservice/commit/06e8c1d))
* typo ([#82](https://github.com/kikobeats/tom-microservice/issues/82)) ([b7b6542](https://github.com/kikobeats/tom-microservice/commit/b7b6542))

### [2.7.2](https://github.com/kikobeats/tom-microservice/compare/v2.7.1...v2.7.2) (2019-08-31)

### [2.7.1](https://github.com/kikobeats/tom-microservice/compare/v2.7.0...v2.7.1) (2019-08-31)

## [2.7.0](https://github.com/kikobeats/tom-microservice/compare/v2.6.0...v2.7.0) (2019-08-31)


### Bug Fixes

* access plan id ([22da53e](https://github.com/kikobeats/tom-microservice/commit/22da53e))
* better adapter interface ([31163c1](https://github.com/kikobeats/tom-microservice/commit/31163c1))
* simple key/value ([54db2c0](https://github.com/kikobeats/tom-microservice/commit/54db2c0))
* template should be optional ([fd06efc](https://github.com/kikobeats/tom-microservice/commit/fd06efc))


### Features

* add payment/session endpoint ([ee7ef2f](https://github.com/kikobeats/tom-microservice/commit/ee7ef2f))
* add stripe webhook support ([cbd7942](https://github.com/kikobeats/tom-microservice/commit/cbd7942))

## [2.6.0](https://github.com/kikobeats/tom-microservice/compare/v2.5.9...v2.6.0) (2019-08-27)


### Features

* fill customer metadata ([#80](https://github.com/kikobeats/tom-microservice/issues/80)) ([2c16a4c](https://github.com/kikobeats/tom-microservice/commit/2c16a4c))
* fill user metadata ([bfdf997](https://github.com/kikobeats/tom-microservice/commit/bfdf997))

### [2.5.9](https://github.com/kikobeats/tom-microservice/compare/v2.5.8...v2.5.9) (2019-08-27)

### [2.5.8](https://github.com/kikobeats/tom-microservice/compare/v2.5.7...v2.5.8) (2019-08-24)

### [2.5.7](https://github.com/kikobeats/tom-microservice/compare/v2.5.6...v2.5.7) (2019-08-21)

### [2.5.6](https://github.com/kikobeats/tom-microservice/compare/v2.5.5...v2.5.6) (2019-08-19)


### Bug Fixes

* linter ([d3fadee](https://github.com/kikobeats/tom-microservice/commit/d3fadee))

### [2.5.5](https://github.com/kikobeats/tom-microservice/compare/v2.5.4...v2.5.5) (2019-08-15)

### [2.5.4](https://github.com/kikobeats/tom-microservice/compare/v2.5.3...v2.5.4) (2019-08-15)


### Bug Fixes

* typo ([d7a0f46](https://github.com/kikobeats/tom-microservice/commit/d7a0f46))

### [2.5.3](https://github.com/kikobeats/tom-microservice/compare/v2.5.2...v2.5.3) (2019-08-14)


### Bug Fixes

* wait server is ready ([4df4910](https://github.com/kikobeats/tom-microservice/commit/4df4910))

### [2.5.2](https://github.com/kikobeats/tom-microservice/compare/v2.5.1...v2.5.2) (2019-08-11)

### [2.5.1](https://github.com/kikobeats/tom-microservice/compare/v2.5.0...v2.5.1) (2019-07-30)

## [2.5.0](https://github.com/kikobeats/tom-microservice/compare/v2.3.37...v2.5.0) (2019-06-19)


### Bug Fixes

* typo ([de0c2d3](https://github.com/kikobeats/tom-microservice/commit/de0c2d3))


### Build System

* update dependencies ([cbdadf9](https://github.com/kikobeats/tom-microservice/commit/cbdadf9))
* update dependencies ([c81ede2](https://github.com/kikobeats/tom-microservice/commit/c81ede2))
* update travis ([4a5eac4](https://github.com/kikobeats/tom-microservice/commit/4a5eac4))


### Features

* remove deep-map dependency ([15b6ab9](https://github.com/kikobeats/tom-microservice/commit/15b6ab9))


### Tests

* rename helper ([9c0fbfc](https://github.com/kikobeats/tom-microservice/commit/9c0fbfc))



## [2.4.0](https://github.com/kikobeats/tom-microservice/compare/v2.3.37...v2.4.0) (2019-06-04)


### Build System

* update dependencies ([cbdadf9](https://github.com/kikobeats/tom-microservice/commit/cbdadf9))
* update dependencies ([c81ede2](https://github.com/kikobeats/tom-microservice/commit/c81ede2))


### Features

* remove deep-map dependency ([15b6ab9](https://github.com/kikobeats/tom-microservice/commit/15b6ab9))


### Tests

* rename helper ([9c0fbfc](https://github.com/kikobeats/tom-microservice/commit/9c0fbfc))



### [2.3.37](https://github.com/kikobeats/tom-microservice/compare/v2.3.36...v2.3.37) (2019-05-28)


### Bug Fixes

* **package:** update beauty-error to version 1.2.0 ([77d0b47](https://github.com/kikobeats/tom-microservice/commit/77d0b47))



### [2.3.36](https://github.com/kikobeats/tom-microservice/compare/v2.3.35...v2.3.36) (2019-05-26)


### Bug Fixes

* **package:** update to-query to version 1.4.0 ([c193a8a](https://github.com/kikobeats/tom-microservice/commit/c193a8a))



### [2.3.35](https://github.com/kikobeats/tom-microservice/compare/v2.3.34...v2.3.35) (2019-05-25)


### Bug Fixes

* **package:** update to-query to version 1.3.0 ([a57b7b2](https://github.com/kikobeats/tom-microservice/commit/a57b7b2))



### [2.3.34](https://github.com/kikobeats/tom-microservice/compare/v2.3.33...v2.3.34) (2019-05-24)


### Bug Fixes

* **package:** update to-query to version 1.2.1 ([664d79d](https://github.com/kikobeats/tom-microservice/commit/664d79d))



### [2.3.33](https://github.com/kikobeats/tom-microservice/compare/v2.3.32...v2.3.33) (2019-05-23)


### Bug Fixes

* **package:** update to-query to version 1.1.0 ([05f10a0](https://github.com/kikobeats/tom-microservice/commit/05f10a0))



### [2.3.32](https://github.com/kikobeats/tom-microservice/compare/v2.3.31...v2.3.32) (2019-05-23)


### Build System

* update dependencies ([a59ae1f](https://github.com/kikobeats/tom-microservice/commit/a59ae1f))
* use to-query dependency ([3943f38](https://github.com/kikobeats/tom-microservice/commit/3943f38))



### [2.3.31](https://github.com/kikobeats/tom-microservice/compare/v2.3.30...v2.3.31) (2019-05-20)


### Build System

* change git-authors-cli position ([05a1eab](https://github.com/kikobeats/tom-microservice/commit/05a1eab))



### [2.3.30](https://github.com/kikobeats/tom-microservice/compare/v2.3.29...v2.3.30) (2019-05-17)


### Bug Fixes

* **package:** update express to version 4.17.0 ([d7e0715](https://github.com/kikobeats/tom-microservice/commit/d7e0715))



### [2.3.29](https://github.com/kikobeats/tom-microservice/compare/v2.3.28...v2.3.29) (2019-05-15)


### Bug Fixes

* **package:** update stripe to version 7.0.0 ([91f0188](https://github.com/kikobeats/tom-microservice/commit/91f0188))



### [2.3.28](https://github.com/kikobeats/tom-microservice/compare/v2.3.26...v2.3.28) (2019-05-12)


### Bug Fixes

* **package:** update update-notifier to version 2.6.0 ([008e246](https://github.com/kikobeats/tom-microservice/commit/008e246))
* linter ([4876baf](https://github.com/kikobeats/tom-microservice/commit/4876baf))


### Build System

* update dependencies ([252c026](https://github.com/kikobeats/tom-microservice/commit/252c026))



### [2.3.27](https://github.com/kikobeats/tom-microservice/compare/v2.3.26...v2.3.27) (2019-05-12)


### Bug Fixes

* **package:** update update-notifier to version 2.6.0 ([008e246](https://github.com/kikobeats/tom-microservice/commit/008e246))


### Build System

* update dependencies ([252c026](https://github.com/kikobeats/tom-microservice/commit/252c026))



### [2.3.26](https://github.com/kikobeats/tom-microservice/compare/v2.3.25...v2.3.26) (2019-05-05)


### Bug Fixes

* **package:** update helmet to version 3.18.0 ([80b3051](https://github.com/kikobeats/tom-microservice/commit/80b3051))



## [2.3.25](https://github.com/kikobeats/tom-microservice/compare/v2.3.24...v2.3.25) (2019-05-03)


### Bug Fixes

* **package:** update helmet to version 3.17.0 ([4af12bc](https://github.com/kikobeats/tom-microservice/commit/4af12bc))



## [2.3.24](https://github.com/kikobeats/tom-microservice/compare/v2.3.23...v2.3.24) (2019-04-30)


### Bug Fixes

* **package:** update pupa to version 2.0.0 ([6e0ac0b](https://github.com/kikobeats/tom-microservice/commit/6e0ac0b))



## [2.3.23](https://github.com/kikobeats/tom-microservice/compare/v2.3.22...v2.3.23) (2019-04-26)


### Bug Fixes

* **package:** update body-parser to version 1.19.0 ([6720974](https://github.com/kikobeats/tom-microservice/commit/6720974))



## [2.3.22](https://github.com/kikobeats/tom-microservice/compare/v2.3.21...v2.3.22) (2019-04-24)


### Bug Fixes

* **package:** update auto-parse to version 1.7.0 ([c68539a](https://github.com/kikobeats/tom-microservice/commit/c68539a))
* **package:** update pretty-ms to version 5.0.0 ([f952899](https://github.com/kikobeats/tom-microservice/commit/f952899))



## [2.3.21](https://github.com/kikobeats/tom-microservice/compare/v2.3.20...v2.3.21) (2019-04-18)


### Bug Fixes

* **package:** update time-span to version 3.1.0 ([2f4789e](https://github.com/kikobeats/tom-microservice/commit/2f4789e))



<a name="2.3.20"></a>
## [2.3.20](https://github.com/kikobeats/tom-microservice/compare/v2.3.19...v2.3.20) (2019-04-06)


### Bug Fixes

* **package:** update nodemailer to version 6.1.0 ([bd4edd6](https://github.com/kikobeats/tom-microservice/commit/bd4edd6))



<a name="2.3.19"></a>
## [2.3.19](https://github.com/kikobeats/tom-microservice/compare/v2.3.18...v2.3.19) (2019-04-03)


### Bug Fixes

* **package:** update p-reflect to version 2.1.0 ([a9ba9f7](https://github.com/kikobeats/tom-microservice/commit/a9ba9f7))
* **package:** update p-waterfall to version 2.1.0 ([81eb730](https://github.com/kikobeats/tom-microservice/commit/81eb730))



<a name="2.3.18"></a>
## [2.3.18](https://github.com/kikobeats/tom-microservice/compare/v2.3.17...v2.3.18) (2019-03-31)


### Bug Fixes

* **package:** update p-retry to version 4.1.0 ([379d249](https://github.com/kikobeats/tom-microservice/commit/379d249))



<a name="2.3.17"></a>
## [2.3.17](https://github.com/kikobeats/tom-microservice/compare/v2.3.16...v2.3.17) (2019-03-25)


### Bug Fixes

* **package:** update nodemailer to version 6.0.0 ([1008729](https://github.com/kikobeats/tom-microservice/commit/1008729))



<a name="2.3.16"></a>
## [2.3.16](https://github.com/kikobeats/tom-microservice/compare/v2.3.14...v2.3.16) (2019-03-24)


### Bug Fixes

* **package:** update cosmiconfig to version 5.2.0 ([af15009](https://github.com/kikobeats/tom-microservice/commit/af15009))
* **package:** update p-reflect to version 2.0.0 ([e968244](https://github.com/kikobeats/tom-microservice/commit/e968244))
* **package:** update p-waterfall to version 2.0.0 ([111931f](https://github.com/kikobeats/tom-microservice/commit/111931f))



<a name="2.3.15"></a>
## [2.3.15](https://github.com/kikobeats/tom-microservice/compare/v2.3.14...v2.3.15) (2019-03-18)


### Bug Fixes

* **package:** update p-reflect to version 2.0.0 ([e968244](https://github.com/kikobeats/tom-microservice/commit/e968244))
* **package:** update p-waterfall to version 2.0.0 ([111931f](https://github.com/kikobeats/tom-microservice/commit/111931f))



<a name="2.3.14"></a>
## [2.3.14](https://github.com/kikobeats/tom-microservice/compare/v2.3.13...v2.3.14) (2019-03-11)


### Bug Fixes

* **package:** update p-retry to version 4.0.0 ([4bd66df](https://github.com/kikobeats/tom-microservice/commit/4bd66df))



<a name="2.3.13"></a>
## [2.3.13](https://github.com/kikobeats/tom-microservice/compare/v2.3.12...v2.3.13) (2019-03-10)


### Bug Fixes

* **package:** update helmet to version 3.16.0 ([5497418](https://github.com/kikobeats/tom-microservice/commit/5497418))



<a name="2.3.12"></a>
## [2.3.12](https://github.com/kikobeats/tom-microservice/compare/v2.3.11...v2.3.12) (2019-03-08)


### Bug Fixes

* **package:** update time-span to version 3.0.0 ([b9d191d](https://github.com/kikobeats/tom-microservice/commit/b9d191d))



<a name="2.3.11"></a>
## [2.3.11](https://github.com/kikobeats/tom-microservice/compare/v2.3.10...v2.3.11) (2019-02-18)



<a name="2.3.10"></a>
## [2.3.10](https://github.com/kikobeats/tom-microservice/compare/v2.3.8...v2.3.10) (2019-01-17)


### Bug Fixes

* **package:** update got to version 9.6.0 ([738882b](https://github.com/kikobeats/tom-microservice/commit/738882b))
* **package:** update ow to version 0.10.0 ([dddd906](https://github.com/kikobeats/tom-microservice/commit/dddd906))
* **package:** update ow to version 0.9.0 ([151165b](https://github.com/kikobeats/tom-microservice/commit/151165b))



<a name="2.3.9"></a>
## [2.3.9](https://github.com/kikobeats/tom-microservice/compare/v2.3.8...v2.3.9) (2019-01-15)


### Bug Fixes

* **package:** update ow to version 0.10.0 ([dddd906](https://github.com/kikobeats/tom-microservice/commit/dddd906))
* **package:** update ow to version 0.9.0 ([151165b](https://github.com/kikobeats/tom-microservice/commit/151165b))



<a name="2.3.8"></a>
## [2.3.8](https://github.com/kikobeats/tom-microservice/compare/v2.3.7...v2.3.8) (2019-01-09)


### Bug Fixes

* **package:** update nodemailer to version 5.1.0 ([df0769e](https://github.com/kikobeats/tom-microservice/commit/df0769e))



<a name="2.3.7"></a>
## [2.3.7](https://github.com/kikobeats/tom-microservice/compare/v2.3.6...v2.3.7) (2018-12-28)


### Bug Fixes

* **package:** update nodemailer to version 5.0.0 ([edc8b33](https://github.com/kikobeats/tom-microservice/commit/edc8b33))



<a name="2.3.6"></a>
## [2.3.6](https://github.com/kikobeats/tom-microservice/compare/v2.3.5...v2.3.6) (2018-12-19)


### Bug Fixes

* **package:** update jsendp to version 2.1.0 ([93ec870](https://github.com/kikobeats/tom-microservice/commit/93ec870))



<a name="2.3.5"></a>
## [2.3.5](https://github.com/kikobeats/tom-microservice/compare/v2.3.4...v2.3.5) (2018-12-19)


### Bug Fixes

* **package:** update got to version 9.5.0 ([0e13b20](https://github.com/kikobeats/tom-microservice/commit/0e13b20))



<a name="2.3.4"></a>
## [2.3.4](https://github.com/kikobeats/tom-microservice/compare/v2.3.3...v2.3.4) (2018-12-12)


### Bug Fixes

* **package:** update p-retry to version 3.0.0 ([2587c8d](https://github.com/kikobeats/tom-microservice/commit/2587c8d))



<a name="2.3.3"></a>
## [2.3.3](https://github.com/kikobeats/tom-microservice/compare/v2.3.2...v2.3.3) (2018-12-11)


### Bug Fixes

* **package:** update got to version 9.4.0 ([d436f42](https://github.com/kikobeats/tom-microservice/commit/d436f42))



<a name="2.3.2"></a>
## [2.3.2](https://github.com/kikobeats/tom-microservice/compare/v2.3.1...v2.3.2) (2018-12-03)


### Bug Fixes

* **package:** update auto-parse to version 1.6.0 ([82915fb](https://github.com/kikobeats/tom-microservice/commit/82915fb))



<a name="2.3.1"></a>
## [2.3.1](https://github.com/kikobeats/tom-microservice/compare/v2.3.0...v2.3.1) (2018-11-27)


### Bug Fixes

* **package:** update stripe to version 6.16.0 ([a1cc119](https://github.com/kikobeats/tom-microservice/commit/a1cc119))



<a name="2.3.0"></a>
# [2.3.0](https://github.com/kikobeats/tom-microservice/compare/v2.2.10...v2.3.0) (2018-11-26)


### Features

* better logging errors ([151b611](https://github.com/kikobeats/tom-microservice/commit/151b611))



<a name="2.2.10"></a>
## [2.2.10](https://github.com/kikobeats/tom-microservice/compare/v2.2.9...v2.2.10) (2018-11-19)


### Bug Fixes

* **package:** update nodemailer to version 4.7.0 ([0b40d67](https://github.com/kikobeats/tom-microservice/commit/0b40d67))



<a name="2.2.9"></a>
## [2.2.9](https://github.com/kikobeats/tom-microservice/compare/v2.2.8...v2.2.9) (2018-11-12)


### Bug Fixes

* **package:** update stripe to version 6.15.0 ([7fc8e39](https://github.com/kikobeats/tom-microservice/commit/7fc8e39))



<a name="2.2.8"></a>
## [2.2.8](https://github.com/kikobeats/tom-microservice/compare/v2.2.7...v2.2.8) (2018-11-12)


### Bug Fixes

* error message ([8aa2392](https://github.com/kikobeats/tom-microservice/commit/8aa2392))



<a name="2.2.7"></a>
## [2.2.7](https://github.com/kikobeats/tom-microservice/compare/v2.2.6...v2.2.7) (2018-11-12)


### Bug Fixes

* call method ([a3b0bb1](https://github.com/kikobeats/tom-microservice/commit/a3b0bb1))



<a name="2.2.6"></a>
## [2.2.6](https://github.com/kikobeats/tom-microservice/compare/v2.2.5...v2.2.6) (2018-11-09)


### Bug Fixes

* **package:** update stripe to version 6.14.0 ([ee1a28c](https://github.com/kikobeats/tom-microservice/commit/ee1a28c))



<a name="2.2.5"></a>
## [2.2.5](https://github.com/kikobeats/tom-microservice/compare/v2.2.4...v2.2.5) (2018-11-07)


### Bug Fixes

* **package:** update helmet to version 3.15.0 ([38be890](https://github.com/kikobeats/tom-microservice/commit/38be890))



<a name="2.2.4"></a>
## [2.2.4](https://github.com/kikobeats/tom-microservice/compare/v2.2.3...v2.2.4) (2018-10-30)


### Bug Fixes

* **package:** update stripe to version 6.13.0 ([69d42c7](https://github.com/kikobeats/tom-microservice/commit/69d42c7))



<a name="2.2.3"></a>
## [2.2.3](https://github.com/kikobeats/tom-microservice/compare/v2.2.2...v2.2.3) (2018-10-30)


### Bug Fixes

* **package:** update got to version 9.3.0 ([d5494fa](https://github.com/kikobeats/tom-microservice/commit/d5494fa))



<a name="2.2.2"></a>
## [2.2.2](https://github.com/kikobeats/tom-microservice/compare/v2.2.1...v2.2.2) (2018-10-30)


### Bug Fixes

* **package:** update clean-stack to version 2.0.0 ([d033a94](https://github.com/kikobeats/tom-microservice/commit/d033a94))



<a name="2.2.1"></a>
## 2.2.1 (2018-10-16)


### Bug Fixes

* **package:** update ow to version 0.8.0 ([20b7f6b](https://github.com/kikobeats/tom-microservice/commit/20b7f6b))



<a name="2.2.0"></a>
# 2.2.0 (2018-08-28)



<a name="2.1.2"></a>
## 2.1.2 (2018-08-23)



<a name="2.1.1"></a>
## 2.1.1 (2018-08-22)



<a name="2.1.0"></a>
# 2.1.0 (2018-08-21)



<a name="2.0.0"></a>
# 2.0.0 (2018-07-29)



<a name="1.1.3"></a>
## 1.1.3 (2018-05-11)



<a name="1.1.2"></a>
## 1.1.2 (2018-05-10)



<a name="1.1.1"></a>
## 1.1.1 (2018-03-24)



<a name="1.1.0"></a>
# 1.1.0 (2018-03-23)



<a name="1.0.5"></a>
## 1.0.5 (2018-01-08)



<a name="1.0.4"></a>
## 1.0.4 (2018-01-07)



<a name="1.0.3"></a>
## 1.0.3 (2018-01-05)



<a name="1.0.2"></a>
## 1.0.2 (2018-01-05)



<a name="1.0.1"></a>
## 1.0.1 (2018-01-05)



<a name="1.0.0"></a>
# 1.0.0 (2018-01-05)



<a name="2.2.0"></a>
# 2.2.0 (2018-08-28)

* Add Twitter integration ([4665a46](https://github.com/kikobeats/tom-microservice/commit/4665a46)), closes [#15](https://github.com/kikobeats/tom-microservice/issues/15)
* Add Twitter integration ([1f8e9cc](https://github.com/kikobeats/tom-microservice/commit/1f8e9cc)), closes [#15](https://github.com/kikobeats/tom-microservice/issues/15)
* Add Twitter integration ([d06cac6](https://github.com/kikobeats/tom-microservice/commit/d06cac6)), closes [#15](https://github.com/kikobeats/tom-microservice/issues/15)



<a name="2.1.2"></a>
## 2.1.2 (2018-08-23)

* Fix default cors ([c941aa5](https://github.com/kikobeats/tom-microservice/commit/c941aa5))



<a name="2.1.1"></a>
## 2.1.1 (2018-08-22)

* Pass previous props in batch series ([c3faf8d](https://github.com/kikobeats/tom-microservice/commit/c3faf8d))
* Unify notification responses ([269309f](https://github.com/kikobeats/tom-microservice/commit/269309f))



<a name="2.1.0"></a>
# 2.1.0 (2018-08-21)

* Attach payload to response ([3f90d4c](https://github.com/kikobeats/tom-microservice/commit/3f90d4c))
* Update ([1a3f106](https://github.com/kikobeats/tom-microservice/commit/1a3f106))
* Update ([6001985](https://github.com/kikobeats/tom-microservice/commit/6001985))
* Update lint ([986e37f](https://github.com/kikobeats/tom-microservice/commit/986e37f))
* Update plan id for resting ([206de9f](https://github.com/kikobeats/tom-microservice/commit/206de9f))



<a name="2.0.0"></a>
# 2.0.0 (2018-07-29)

* Add /notifications/slack to the README ([cad1cc5](https://github.com/kikobeats/tom-microservice/commit/cad1cc5))
* Add batch command ([ad5d2fc](https://github.com/kikobeats/tom-microservice/commit/ad5d2fc)), closes [#12](https://github.com/kikobeats/tom-microservice/issues/12)
* Add coveralls ([9174cde](https://github.com/kikobeats/tom-microservice/commit/9174cde))
* Add documentation for /notification/telegram ([65bb49c](https://github.com/kikobeats/tom-microservice/commit/65bb49c))
* Add event emitter system ([7f60516](https://github.com/kikobeats/tom-microservice/commit/7f60516))
* Add retry for commands ([162a32a](https://github.com/kikobeats/tom-microservice/commit/162a32a)), closes [#8](https://github.com/kikobeats/tom-microservice/issues/8)
* Add slack integration ([8db5c97](https://github.com/kikobeats/tom-microservice/commit/8db5c97))
* Add telegram notification command ([759f5e4](https://github.com/kikobeats/tom-microservice/commit/759f5e4))
* Add template support for slack notifications ([21fa811](https://github.com/kikobeats/tom-microservice/commit/21fa811))
* Adjust menu ([b9ccbf1](https://github.com/kikobeats/tom-microservice/commit/b9ccbf1)), closes [#5](https://github.com/kikobeats/tom-microservice/issues/5)
* Adjust style for block codes ([8c10545](https://github.com/kikobeats/tom-microservice/commit/8c10545)), closes [#4](https://github.com/kikobeats/tom-microservice/issues/4)
* Don't access template directly ([64a08a8](https://github.com/kikobeats/tom-microservice/commit/64a08a8))
* Ensure required config value are present ([d0e5b60](https://github.com/kikobeats/tom-microservice/commit/d0e5b60))
* Fix event multiple events ([99e0a7f](https://github.com/kikobeats/tom-microservice/commit/99e0a7f))
* Fix resolve compilation with non template ([b6bd194](https://github.com/kikobeats/tom-microservice/commit/b6bd194))
* Fix tests ([dfbf28d](https://github.com/kikobeats/tom-microservice/commit/dfbf28d))
* Fix typo ([530ef40](https://github.com/kikobeats/tom-microservice/commit/530ef40))
* Move credential error inside commands ([d5658fa](https://github.com/kikobeats/tom-microservice/commit/d5658fa))
* Prefix environment variables ([a993fb5](https://github.com/kikobeats/tom-microservice/commit/a993fb5))
* Redesign docs ([ec279bb](https://github.com/kikobeats/tom-microservice/commit/ec279bb))
* Refactor tests ([a3e50ad](https://github.com/kikobeats/tom-microservice/commit/a3e50ad))
* Remove telebot and use a simple request instead ([0475b80](https://github.com/kikobeats/tom-microservice/commit/0475b80))
* Remove unused dependencies ([598da6e](https://github.com/kikobeats/tom-microservice/commit/598da6e))
* Rename chat_id to chatId ([5196572](https://github.com/kikobeats/tom-microservice/commit/5196572))
* Tweaks ([7d061ba](https://github.com/kikobeats/tom-microservice/commit/7d061ba))
* Tweaks ([1dee0f2](https://github.com/kikobeats/tom-microservice/commit/1dee0f2))
* Tweaks ([c081909](https://github.com/kikobeats/tom-microservice/commit/c081909))
* Unify naming ([51edb69](https://github.com/kikobeats/tom-microservice/commit/51edb69))
* Unify normalization ([537e705](https://github.com/kikobeats/tom-microservice/commit/537e705))
* Unify template support ([c1f13a9](https://github.com/kikobeats/tom-microservice/commit/c1f13a9))
* Update ([44d01a5](https://github.com/kikobeats/tom-microservice/commit/44d01a5))
* Update ([a0ec320](https://github.com/kikobeats/tom-microservice/commit/a0ec320))
* Update docs ([f65d97b](https://github.com/kikobeats/tom-microservice/commit/f65d97b))
* Update docs ([51f6dce](https://github.com/kikobeats/tom-microservice/commit/51f6dce))
* Update docs ([6e9d5a1](https://github.com/kikobeats/tom-microservice/commit/6e9d5a1))
* Update index.html ([25a3d1c](https://github.com/kikobeats/tom-microservice/commit/25a3d1c))
* Update index.html ([0d8f661](https://github.com/kikobeats/tom-microservice/commit/0d8f661))
* Update payment commands ([717035d](https://github.com/kikobeats/tom-microservice/commit/717035d))
* Update README.md ([2d72903](https://github.com/kikobeats/tom-microservice/commit/2d72903))
* Update README.md ([be00ef1](https://github.com/kikobeats/tom-microservice/commit/be00ef1))
* Update style.css ([2315e9c](https://github.com/kikobeats/tom-microservice/commit/2315e9c))
* Update tests ([e340307](https://github.com/kikobeats/tom-microservice/commit/e340307))
* Use got instead of node-fetch ([e751d4d](https://github.com/kikobeats/tom-microservice/commit/e751d4d))



<a name="1.1.3"></a>
## 1.1.3 (2018-05-11)

* Style tweaks ([37c9ac4](https://github.com/kikobeats/tom-microservice/commit/37c9ac4))



<a name="1.1.2"></a>
## 1.1.2 (2018-05-10)

* Add copy clipboard button ([2183058](https://github.com/kikobeats/tom-microservice/commit/2183058))
* Add list space ([471716f](https://github.com/kikobeats/tom-microservice/commit/471716f))
* Update ([f64c266](https://github.com/kikobeats/tom-microservice/commit/f64c266))
* Update deps ([220b946](https://github.com/kikobeats/tom-microservice/commit/220b946))



<a name="1.1.1"></a>
## 1.1.1 (2018-03-24)

* Adjust doc style ([e9d6fbf](https://github.com/kikobeats/tom-microservice/commit/e9d6fbf))
* Improve branding ([e5f6dc6](https://github.com/kikobeats/tom-microservice/commit/e5f6dc6))
* Update README.md ([f876872](https://github.com/kikobeats/tom-microservice/commit/f876872))



<a name="1.1.0"></a>
# 1.1.0 (2018-03-23)

* Add update payment support ([f2b02ef](https://github.com/kikobeats/tom-microservice/commit/f2b02ef))
* Auto generate commands based on scaffold ([1bd7bdf](https://github.com/kikobeats/tom-microservice/commit/1bd7bdf))
* Tweaks ([eb4d684](https://github.com/kikobeats/tom-microservice/commit/eb4d684))
* Update deps ([35c16f6](https://github.com/kikobeats/tom-microservice/commit/35c16f6))



<a name="1.0.5"></a>
## 1.0.5 (2018-01-08)

* Send 204 status code instead of 200 and empty content ([00b5b67](https://github.com/kikobeats/tom-microservice/commit/00b5b67))
* Update copy ([0144477](https://github.com/kikobeats/tom-microservice/commit/0144477))



<a name="1.0.4"></a>
## 1.0.4 (2018-01-07)

* Improve email support ([6912046](https://github.com/kikobeats/tom-microservice/commit/6912046))
* Update README.md ([ed31c70](https://github.com/kikobeats/tom-microservice/commit/ed31c70))



<a name="1.0.3"></a>
## 1.0.3 (2018-01-05)

* Avoid authenticate ping requests ([ca4100e](https://github.com/kikobeats/tom-microservice/commit/ca4100e))



<a name="1.0.2"></a>
## 1.0.2 (2018-01-05)

* Avoid load update-notifier on production scenarios ([13c0e68](https://github.com/kikobeats/tom-microservice/commit/13c0e68))



<a name="1.0.1"></a>
## 1.0.1 (2018-01-05)

* Update README.md ([b583ad5](https://github.com/kikobeats/tom-microservice/commit/b583ad5))
* Update website ([1fdbbc0](https://github.com/kikobeats/tom-microservice/commit/1fdbbc0))



<a name="1.0.0"></a>
# 1.0.0 (2018-01-05)

* Add CNAME ([3fa5cac](https://github.com/kikobeats/tom-microservice/commit/3fa5cac))
* Add docs ([0eae9d5](https://github.com/kikobeats/tom-microservice/commit/0eae9d5))
* Add extra break line ([1b0cea4](https://github.com/kikobeats/tom-microservice/commit/1b0cea4))
* Add missing dependencies ([6599464](https://github.com/kikobeats/tom-microservice/commit/6599464))
* Adjust style ([20e04e5](https://github.com/kikobeats/tom-microservice/commit/20e04e5))
* Adjust style ([bd4a21b](https://github.com/kikobeats/tom-microservice/commit/bd4a21b))
* Be possible send notification after payment ([4fe0cb6](https://github.com/kikobeats/tom-microservice/commit/4fe0cb6))
* Ensure all body keys are camel case ([e2d4677](https://github.com/kikobeats/tom-microservice/commit/e2d4677))
* First commit ([1e08e4d](https://github.com/kikobeats/tom-microservice/commit/1e08e4d))
* Remove process exit ([a67aba4](https://github.com/kikobeats/tom-microservice/commit/a67aba4))
* Remove unnecessary log ([53ad996](https://github.com/kikobeats/tom-microservice/commit/53ad996))
* Tweaks ([18b9ef8](https://github.com/kikobeats/tom-microservice/commit/18b9ef8))
* Update logo ([c294841](https://github.com/kikobeats/tom-microservice/commit/c294841))
* Update meta ([ad0cc38](https://github.com/kikobeats/tom-microservice/commit/ad0cc38))
* Update README.md ([82fb0ba](https://github.com/kikobeats/tom-microservice/commit/82fb0ba))
