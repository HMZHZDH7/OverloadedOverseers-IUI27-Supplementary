"""
Paths and settings shared by all analysis scripts.

Replace the placeholder folders below with the locations of your own data before
running any script. See README.md for the expected file formats.
"""
import os

# --- Input data ----------------------------------------------------------------

# Gaze recordings, one file per participant (P1, P2, ...).
# Reformating.py reads the raw .txt recordings from this folder and writes a
# cleaned P<n>.csv (columns Time, X, Y) next to each one. All gaze scripts read
# those CSV files.
GAZE_DIR = "path/to/gaze_data"

# Interaction event logs exported by the prototype (log...Event.csv),
# renamed to P1.csv, P2.csv, ... per participant.
EVENT_LOG_DIR = "path/to/event_logs"

# Form exports from the prototype (data_<date>.csv),
# renamed to data_P1.csv, data_P2.csv, ... per participant.
FORM_DATA_DIR = "path/to/form_data"

# JSON list of the form fields to include in VerifiedPercentage.py, each entry
# having a "FormId" (the field list in discharge-importer/src/scripts/Mapper.ts).
FORM_FIELDS_JSON = "path/to/form_fields.json"

# Number of participants (files P1 ... P<n>) used by the click analyses.
NUM_PARTICIPANTS = 22

# Participant used by the single-recording scripts (EyeRoute.py, Saccades.py).
EXAMPLE_GAZE_FILE = os.path.join(GAZE_DIR, "P1.csv")

# --- Output --------------------------------------------------------------------

# All results (CSV tables, figures, animation) are written below this folder.
RESULTS_DIR = "path/to/results"

# Per-participant fixation lists written by Fixation.py and read by Fatigue.py
# and FixationPlot.py.
FIXATIONS_DIR = os.path.join(RESULTS_DIR, "fixations")

# Fixation-duration figures written by FixationPlot.py.
FIXATION_PLOTS_DIR = os.path.join(RESULTS_DIR, "fixation_plots")

# X-position histograms written by PositionHistogram.py.
POSITION_HISTOGRAMS_DIR = os.path.join(RESULTS_DIR, "position_histograms")

# First-minute vs last-minute fixation summary written by Fatigue.py and read by
# TTestMinute.py and TTestPatient.py.
FATIGUE_SUMMARY_FILE = os.path.join(RESULTS_DIR, "average_comparison.csv")

# --- Checks --------------------------------------------------------------------

def require(*paths):
    """Stop with a clear message if a script needs a path that is still a placeholder."""
    placeholders = [p for p in paths if p.startswith("path/to/")]
    if placeholders:
        raise SystemExit("Replace these placeholder paths in config.py first: " + ", ".join(placeholders))


if not RESULTS_DIR.startswith("path/to/"):
    for _folder in (RESULTS_DIR, FIXATIONS_DIR, FIXATION_PLOTS_DIR, POSITION_HISTOGRAMS_DIR):
        os.makedirs(_folder, exist_ok=True)
