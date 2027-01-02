# Privacy

This page explains how Modelith handles data.

## Models and files

The Modelith browser app does not send your models anywhere. No account is needed.

- Models are kept only in your own files or inside this browser (as drafts).
- The developers do not receive your models, files or folders, and cannot see them. You manage your models yourself (saving, sharing and deleting).
- Fonts and other assets are bundled, so the app does not contact external CDNs.

## Usage data

To help improve it, Modelith sends a limited set of information to the developers.

**In short:** it sends counts of the features used, the version, the kind of browser and so on, and the kinds of errors. It does not send the contents of models, names or file names. It uses no ID that identifies a device or a person. You can turn it off in the settings at any time.

### How to read this page

- **Data is sent from 0.3.0-beta.1 on.** Earlier versions (the stable versions up to 0.2.1, and previews up to 0.3.0-alpha.3) send nothing. Check which version you are running under 「ヘルプ」 (Help) at the top left of the screen.
- **Official builds**: the apps published by this project (the [stable version](https://modelith.github.io/modelith/), release candidates and the [preview](https://modelith.github.io/modelith/preview/)).
- **Other builds**: ones you built yourself or that other people distribute. The destination is part of the default settings in the source code, so they send data just like official builds. Whoever builds the app can make a build that sends nothing (see [If you build Modelith yourself](#if-you-build-modelith-yourself)).

### What is sent

| Data | Example | Why | Can be turned off |
| --- | --- | --- | --- |
| Version and release channel (attached to every report) | `0.3.0-beta.1`, preview (anything but an official build is "other") | To know how widely new versions are used | Yes |
| Startup time | One of: under 1 second, 1–3 seconds, 3–10 seconds, 10 seconds or more | To find environments where startup is slow | Yes |
| Kind of browser and OS | Chrome, Windows (version numbers are not sent) | To decide which environments to test | Yes |
| Screen width | One of: phone, tablet, computer | Same as above | Yes |
| Display language, and whether the browser can open folders | Japanese, yes | Same as above | Yes |
| Getting-started steps | Which of these you did that day: opened a sample, wrote text, switched diagrams, edited in a diagram, created a diagram, saved, opened a folder | To know where new users stop | Yes |
| Number of times each diagram was shown | Block definition diagram: 3 times (names of diagrams are not sent) | To know which diagrams are used | Yes |
| Number of edits | Renames: 2, undos: 1 (by kind of operation) | To know which operations are used | Yes |
| Number of layout operations, saves and exports | Arrange: 1, saved to a local folder: 4, PNG: 1 | Same as above | Yes |
| Number of checks | Runs: 2, runs with 1–9 problems: 1 | Same as above | Yes |
| Number of times plugins were used | 5 in total. For plugins listed in the public registry, also the count for each ID (`jp.example.lint`: 3) | Same as above | Yes |
| Parsing time | Under 100 ms for files under 10 KB: 12 times | To know the speed in slow environments and with large models | Yes |
| Number of times something did not work | Could not load a part of the app: 0 | To find environments where Modelith does not work | Yes |
| Number of weeks used, and when you first used it | 2–4 weeks, `2026-Q4` (a quarter) | To know whether people keep using it, without having an ID | Yes |
| Kind of error and where it happened | `typeError`, line 10 of `assets/index-3f2a.js` | To find bugs early | Yes |

Counts stop at 10,000 per item per day. Items that are not counted yet are sent as 0.
You can see all the values that are actually sent in the app, under 「ヘルプ」 (Help) → 「利用状況の送信…」 (Sending usage data…) → 「送る中身を見る」 (See what is sent).

### How it is sent

- **At startup**: the version, the channel and the startup time are sent.
- **Daily summary**: the day's counts are added up on your side (inside the browser) and sent together after the day ends. Days are divided in Coordinated Universal Time (UTC).
- **When an error happens**: it is sent right away.
- The first time you open Modelith, it tells you once that it sends data and how to turn it off. Until you close that message, nothing is counted and nothing is sent.
- The only destination is the endpoint run by this project (`https://telemetry.modelith-studio.org/`). No outside analytics service such as Google Analytics is used. The traffic passes through the facilities of the cloud provider that hosts the endpoint.
- No credentials such as cookies are attached, nor information about which page the data was sent from.
- **Fetching the plugin registry**: the first time you use a plugin on a given day, the list of the public plugin registry (`https://registry.modelith-studio.org/index.json`) is fetched once. Counts per ID are sent only for plugins on that list (so that the IDs of plugins used only inside a company are not sent). On days when the list cannot be fetched, only the total count is sent. The list is fetched only with the "Send everything" setting.

### What is not sent

- The contents of models (text and diagrams)
- Names of elements, diagrams, files and folders
- Error messages (they may contain words from your model)
- Where an error happened inside a plugin or browser extension
- Any ID that identifies a device or person (no cookies, and no ID stored in the browser)
- Version numbers of the browser or OS, and exact numbers (times, sizes and screen widths are sent only as rough ranges)

The endpoint does not read or keep the sender's IP address or the browser's identification (User-Agent).

### How to turn it off

Choose how much to send under 「ヘルプ」 (Help) → 「利用状況の送信…」 (Sending usage data…). You can change it at any time.

| Choice | What is sent |
| --- | --- |
| 「すべて送る」 (Send everything, the default) | At startup, the daily summary, and when an error happens |
| 「エラーだけ送る」 (Send errors only) | Only when an error happens |
| 「送らない」 (Send nothing) | Nothing |

- When you turn off "Send everything", the counts added up on your side are discarded.
- The setting is kept per browser. Choose again in another browser or on another computer.

### If you build Modelith yourself

- Build with the environment variable `MODELITH_USAGE_ENDPOINT` set to empty to make a build that sends nothing. The first message and the setting do not appear either.

  ```sh
  MODELITH_USAGE_ENDPOINT= npm run build
  ```

- If you give another URL, data is sent there.
- The location of the plugin registry's list can be changed with the environment variable `MODELITH_REGISTRY_INDEX`. Builds that send nothing do not fetch the list either.
- The development screen (`npm run dev`) sends nothing.
- Builds other than official ones send "other" as the release channel. The receiving side also counts anything that does not come from an official page as "other".

The source code that sends the data is in [`web/src/usage/` in modelith](https://github.com/modelith/modelith/tree/dev/web/src/usage), and the reasoning is in [ADR-0026](https://github.com/modelith/modelith/blob/dev/docs/adr/0026-usage-data.md) (in Japanese).

## Plugins

Plugins you add may communicate with the outside. For plugins that can, Modelith says so when it asks whether to run them.
What a plugin sends is decided by its author. → [Permission to run](/en/guide/plugins#permission-to-run)

## Delivery of this site and the app

- The app and this manual are served by GitHub Pages. Records of page visits (such as IP addresses) are handled by GitHub ([GitHub General Privacy Statement](https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement)).
- This manual has no web analytics and uses no cookies.

## Retention and deletion

- **Startup reports and daily summaries**: individual reports are not kept. Only the totals for each item, by the day they were received, are kept.
- **Error reports**: kept individually and deleted after **90 days**.
- The endpoint accepts only the items in the table above and discards anything else.
- The collected numbers are not tied to people or devices (there is no value that identifies them). For this reason, we cannot extract or delete one person's share. To stop sending from now on, use the setting in [How to turn it off](#how-to-turn-it-off).
- What stays on your side (inside the browser) is your choice of how much to send and the counts for the day. Clearing the browser's site data deletes both.

## Changes and contact

- Before sending any new item, we will add it to this page. The history of changes is on GitHub, for the [English](https://github.com/modelith/modelith.github.io/commits/main/docs/en/privacy.md) and [Japanese](https://github.com/modelith/modelith.github.io/commits/main/docs/privacy.md) pages.
- Please send questions and comments to [GitHub Issues](https://github.com/modelith/modelith/issues/new/choose). For anything you would rather not write in public, use a [private report](https://github.com/modelith/modelith/security/advisories/new).
