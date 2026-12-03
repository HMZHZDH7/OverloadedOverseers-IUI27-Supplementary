# Discharge Importer prototype

This is the prototype of the RES-Q+ Discharge Importer used in the user study in Czechia. It is part of the supplementary material for the IUI'27 paper *Overloaded Overseers*.

The screen has two halves:

- **Left:** a stroke discharge letter.
- **Right:** a RES-Q registry form that has been pre-filled from the letter.

Every pre-filled field is colour-coded by how confident the automatic extraction was:

- **Green:** 75% or higher
- **Yellow:** 25–74%
- **Red:** below 25%

Each field has a counter button (for example **1/3**). Clicking it highlights the passage of the letter the value came from and scrolls the letter to that passage. Clicking it again moves to the next passage. Fields can be verified or edited.

## How this version differs from the one used in the study

This copy was prepared for publication, and a few things differ from what participants used:

- **Language.** Participants used a Czech interface and a Czech discharge letter. Both have been translated into English, and the English version opens by default. The original Czech version is still included (see [Czech version](#czech-version)).
- **Redaction.** Contact details in the letter that the original anonymisation had flagged have been replaced with placeholders such as `[phone numbers]`. This applies to both the Czech and the English letter.
- **One letter only.** Only the letter used in the study is included. Code for loading further letters has been removed.
- **Auto-scroll.** Clicking a field's counter button now scrolls the letter to the highlighted passage. In the study version, the letter did not scroll on its own.
- **Launcher fixes.** `package.json` was added, and the launcher was fixed so the page and its files are served correctly.

## Requirements

- **[Node.js](https://nodejs.org/) 18 or newer**, on Windows, macOS or Linux.
- **A recent Chrome or Edge** (version 123 or newer).
- **An internet connection.** jQuery, Quill and highlight.js load from public CDNs.

## Running the prototype

Open a terminal in this folder and run:

```
npm install
npm start
```

`npm install` is only needed the first time. `npm start` starts a local web server on port 3001 and opens <http://localhost:3001/src/discharge-importer-form.html> in your default browser.

To stop it, press **Ctrl+C** in the terminal.

### Czech version

The interface and letter participants actually saw are at <http://localhost:3001/src/discharge-importer-form.cs.html> while the server is running. Apart from the redaction and the changes listed above, this page is the study version. The English page is a text-for-text translation of it.

### What happens during a session

- **Switch** (top of the page) toggles whether numeric confidence percentages are shown next to the colour coding.
- **There is no visible submit button.** As in the study, the form submits itself **11 minutes** after the page loads. The browser then downloads four CSV files:

| File | Contents |
| --- | --- |
| `data_<date>.csv` | Every form field: its value, confidence score, and whether it was verified or edited |
| `log<timestamp>Event.csv` | Clicks and mouse-over/mouse-out events, with the page element under the pointer |
| `log<timestamp>ContinuousMeasurement.csv` | Intended for continuous mouse-position samples. Sampling is never started in this code (as in the study version), so this file contains only its header row |
| `log<timestamp>Meta.csv` | Session duration. The measured sampling rate is 0 for the same reason |

The logs contain no personal data. Users are recorded as `anonymous`, and the device is identified by a random ID stored in the browser.

## Changing the code

The form logic is written in TypeScript in `src/scripts/`, and `build/` holds the compiled JavaScript the page actually loads.

- **After editing a file in `src/scripts/`:** run `npm run build`, then refresh the browser.
- **After editing the HTML or CSS:** just refresh the browser.

## Folder contents

| Path | What it is |
| --- | --- |
| `launch.js` | Starts the web server and opens the browser (`npm start`) |
| `src/discharge-importer-form.html` | The page: letter and registry form (English) |
| `src/discharge-importer-form.cs.html` | The same page in Czech, as used in the study. It loads the Czech letter |
| `src/css/` | Styling |
| `src/logging.js` | Interaction logging and CSV export of the logs |
| `src/scripts/discharge-importer-form.ts` | Form logic: confidence scores, highlights, auto-scroll, data export |
| `src/scripts/Mapper.ts` | Maps form fields to fields in the letter's extracted data |
| `src/scripts/reports/` | The discharge letter (Czech original and English translation) with its extracted data and highlight positions |
| `build/` | Compiled JavaScript and the copied letter files that the page loads |
| `assets/` | Logo and legend images |

## Troubleshooting

- **`EADDRINUSE: address already in use :::3001`:** an earlier server is still running. Close the terminal it is running in. On Windows you can also stop it from PowerShell:
  ```
  Stop-Process -Id (Get-NetTCPConnection -LocalPort 3001 -State Listen).OwningProcess
  ```
- **The page opens but the form or letter is empty:** check that you are online (the libraries load from CDNs) and that your browser is up to date. Press **Ctrl+F5** to reload without the cache.

## Third-party software

- **[jQuery](https://jquery.com/), [Quill](https://quilljs.com/) and [highlight.js](https://highlightjs.org/)** are loaded from their public CDNs.
- **[Express](https://expressjs.com/)** serves the page locally.
