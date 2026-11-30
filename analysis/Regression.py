from config import EVENT_LOG_DIR, FORM_DATA_DIR, NUM_PARTICIPANTS, require
from DataProcessor import DataProcessor
from RegressionPredictor import RegressionPredictor

require(EVENT_LOG_DIR, FORM_DATA_DIR)

# Use the DataProcessor class to load and merge the data
processor = DataProcessor(EVENT_LOG_DIR, FORM_DATA_DIR, NUM_PARTICIPANTS)
final_df = processor.load_and_merge_files()

# Use the RegressionPredictor class to perform regression and predictions
regressor = RegressionPredictor(final_df, 'TrustCount-1', 'ClickCount')
regressor.perform_regression()
regressor.predict_values()
