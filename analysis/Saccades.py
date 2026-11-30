import pandas as pd
import numpy as np

from config import EXAMPLE_GAZE_FILE, require

require(EXAMPLE_GAZE_FILE)

# Read data from the CSV file (set EXAMPLE_GAZE_FILE in config.py)
data = pd.read_csv(EXAMPLE_GAZE_FILE)

# Calculate velocity between consecutive points
data['Velocity'] = np.sqrt((data['X'].diff())**2 + (data['Y'].diff())**2) / data['Time'].diff()

# Define a threshold for saccade detection
velocity_threshold = 10  # Adjust this as per your requirements. For instance, 100 pixels/second

# Find points where the velocity exceeds the threshold
saccades = data[data['Velocity'] > velocity_threshold]

print(f"Number of saccade points: {len(saccades)}")
