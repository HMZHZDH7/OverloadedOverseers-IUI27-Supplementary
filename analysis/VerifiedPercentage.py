import json
import csv
import os

from config import FORM_FIELDS_JSON, FORM_DATA_DIR, RESULTS_DIR, require

require(FORM_FIELDS_JSON, FORM_DATA_DIR, RESULTS_DIR)


# Calculate the percentage of verified fields for a given CSV file
def calculate_verified_percentage(json_data, csv_file_path):
    form_ids = [item['FormId'] for item in json_data]
    total_verified = 0

    with open(csv_file_path, 'r', encoding='utf-8') as f:
        reader = csv.DictReader(f)
        for row in reader:
            field_id = row['FieldId']
            if field_id in form_ids:
                if row['Verified-1'] == 'True':
                    total_verified += 1

    total_fields = len(form_ids)
    percentage = (total_verified / total_fields) * 100

    return percentage


# Path to the JSON list of form fields
json_path = FORM_FIELDS_JSON
with open(json_path, 'r', encoding='utf-8') as f:
    data_json = json.load(f)

# Go through all form-data CSV files
data_dir = FORM_DATA_DIR
results = []

for file_name in os.listdir(data_dir):
    if file_name.endswith('.csv'):
        csv_path = os.path.join(data_dir, file_name)
        percentage = calculate_verified_percentage(data_json, csv_path)
        results.append((os.path.splitext(file_name)[0], percentage))

# Export the results to a new CSV
output_path = os.path.join(RESULTS_DIR, 'verified_percentages.csv')
with open(output_path, 'w', newline='', encoding='utf-8') as f:
    writer = csv.writer(f)
    writer.writerow(['FileName', 'Percentage'])
    writer.writerows(results)

print(f"Results exported to {output_path}")
