# Analysis scripts

These scripts were used to analyse the data from the Discharge Importer user study. They are part of the supplementary material for the IUI'27 paper *Overloaded Overseers*.

There are two kinds of input:

- **Gaze recordings:** screen coordinates over time, one recording per participant.
- **Interaction data exported by the prototype:** event logs and form exports.

Each script is a standalone file that you run on its own. All file locations are set in one place, `config.py`.

## Setup

1. **Install Python 3 and the packages.** The scripts were last tested with Python 3.14, pandas 3.1, NumPy 2.5, SciPy 1.18, scikit-learn 1.9, seaborn 0.13 and matplotlib 3.11.
   ```
   pip install -r requirements.txt
   ```
2. **For `EyeRoute.py` only:** install [FFmpeg](https://ffmpeg.org/) and make sure it is on your `PATH`.
3. **Edit `config.py`.** Replace each `path/to/...` placeholder with a folder on your machine. A script stops with a message if a path it needs is still a placeholder. Output folders are created automatically.
4. **Run each script** from this folder, for example:
   ```
   python Fixation.py
   ```

## Input files

Participants are identified as `P1`, `P2`, … in every file name. `TTestPatient.py` relies on this numbering.

### Gaze recordings (`GAZE_DIR`)

Each raw recording is a text file named `P<n>.txt`. The first line is skipped, and each following line holds one gaze sample:

```
TobiiStream <timestamp in ms> <x> <y>
```

`Reformating.py` converts each file into `P<n>.csv` in the same folder, with these columns:

- `Time`: milliseconds since the first sample
- `X`, `Y`: screen pixels

All other gaze scripts read those CSV files. If your recordings are in another format, you can create `P<n>.csv` files with these three columns yourself and skip `Reformating.py`.

The screen is assumed to be **1920 × 1080 pixels**. In the prototype, the discharge letter fills the left half of the screen and the form the right half.

### Interaction data

- **Event logs (`EVENT_LOG_DIR`):** one comma-separated file per participant, named `P<n>.csv`. It needs these columns:
  - `Timestamp`, formatted `YYYY-MM-DD HH:MM:SS.ffffff`
  - `Event`, for example `click`
  - `Element`: the field's highlight button, written as `<FieldId> Iterator`
- **Form exports (`FORM_DATA_DIR`):** the `data_<date>.csv` file the prototype downloads at the end of a session, renamed to `data_P<n>.csv`. The scripts use the `FieldId`, `TrustCount-1` (the field's confidence score) and `Verified-1` columns.
- **Field list (`FORM_FIELDS_JSON`):** a JSON list of the form fields to count in `VerifiedPercentage.py`, for example `[{"FormId": "age"}, {"FormId": "sex"}]`. The full field list is in `discharge-importer/src/scripts/Mapper.ts`.

## Scripts

Run them in the order below. Each script reads what the earlier ones wrote, and all output goes to `RESULTS_DIR`.

### Gaze analysis

| Script | What it does | Output |
| --- | --- | --- |
| `Reformating.py` | Converts raw recordings to `Time, X, Y` CSV files, with time measured from the first sample | `P<n>.csv` next to each recording |
| `DataHandler.py` | For each second: total distance the gaze travelled and its average speed (pixels per second) | `P<n>.csv` |
| `Fixation.py` | Detects fixations by dispersion: consecutive samples spread over at most 50 px that last at least 100 ms | `fixations/P<n>.csv`: number, duration (ms), start time (ms) |
| `Fatigue.py` | Mean fixation duration in each participant's first minute and last minute, and the difference | `average_comparison.csv` |
| `FixationPlot.py` | Plots fixation duration against fixation number and against start time. Values above the 95th percentile are replaced by the mean | `fixation_plots/P<n>.png` |
| `TTestMinute.py` | Compares first-minute and last-minute mean fixation durations across participants. A Shapiro–Wilk normality test decides between an independent t-test and a Mann–Whitney U test (α = 0.05) | Printed |
| `TTestPatient.py` | Compares last-minute mean fixation duration between odd-numbered and even-numbered participants, using the same tests | Printed |
| `HeatMap.py` | Gaze heatmap per participant (192 × 108 bins), and the share of gaze samples on the left half of the screen (letter) and right half (form) | `heatmap_P<n>.png`, `percentages.csv` |
| `Overall Heatmap.py` | The same, pooled over all participants | `overall_heatmap.png`, `overall_percentages.csv` |
| `PositionHistogram.py` | Histogram of horizontal gaze positions in 10 px bins | `position_histograms/P<n>.png` |
| `Saccades.py` | Counts samples moving faster than 10 px per ms in one recording (`EXAMPLE_GAZE_FILE`) | Printed |
| `EyeRoute.py` | Animates the gaze path of one recording with a 3-second trail (needs FFmpeg) | `eye_tracking_animation.mp4` |

### Interaction analysis

| Script | What it does | Output |
| --- | --- | --- |
| `ReformatingLogging.py` | Converts the `Timestamp` column of each event log to milliseconds since the first event. **This overwrites the files in `EVENT_LOG_DIR`**, so work on a copy | Updated event logs |
| `VerifiedPercentage.py` | Percentage of the listed form fields each participant marked as verified | `verified_percentages.csv` |
| `ClassificationModel.py` | Logistic regression: does a field's confidence score predict whether its highlight button was clicked at least once? Reports 5-fold cross-validated accuracy and prints the prediction for each score from 1 to 100 | Printed |
| `Regression.py` | Linear regression: does a field's confidence score predict how many times its highlight button was clicked? Reports 5-fold cross-validated mean squared error and prints, for each score from 1 to 100, whether the predicted count is above 0.5. Uses `DataProcessor.py` and `RegressionPredictor.py` | Printed |
