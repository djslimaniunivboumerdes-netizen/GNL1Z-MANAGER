import os
import csv
from googleapiclient.discovery import build
from google.oauth2 import service_account

# ==============================================================================
# SCRIPT TO EXTRACT DRIVE LINKS FOR CHAT-PID APP
# Run this in Termux / Pydroid using:
# pip install google-api-python-client google-auth-httplib2 google-auth-oauthlib
# ==============================================================================

# 1. Provide your Service Account JSON file path here
SERVICE_ACCOUNT_FILE = 'credentials.json' 
SCOPES = ['https://www.googleapis.com/auth/drive.readonly']

# Define the IDs of the folders you want to extract from
FOLDERS_TO_SCAN = {
    "PIDs": "1dBgjearqX-msxagM6lcGgXUtXQILzBnd",
    "DCS": "1LB35_eT9YsONVsPudIL1Ddh6SxdBD-Fw"
}

def get_drive_service():
    creds = service_account.Credentials.from_service_account_file(
        SERVICE_ACCOUNT_FILE, scopes=SCOPES)
    return build('drive', 'v3', credentials=creds)

def list_files_in_folder(service, folder_id):
    results = service.files().list(
        q=f"'{folder_id}' in parents and trashed=false",
        fields="nextPageToken, files(id, name, webViewLink)",
        pageSize=1000
    ).execute()
    return results.get('files', [])

def main():
    service = get_drive_service()
    output_data = []

    for folder_name, folder_id in FOLDERS_TO_SCAN.items():
        print(f"Scanning {folder_name} folder...")
        files = list_files_in_folder(service, folder_id)
        
        for file in files:
            # We assume file name contains the tag, e.g., "101-F-502_PID.pdf"
            tag_name = file.get('name').split('.')[0] 
            link = file.get('webViewLink')
            
            output_data.append({
                "Folder": folder_name,
                "File Name": file.get('name'),
                "Tag Approx": tag_name,
                "Link": link
            })
            
    # Save to CSV to easily copy-paste into data.js
    with open("extracted_drive_links.csv", "w", newline='') as f:
        writer = csv.DictWriter(f, fieldnames=["Folder", "File Name", "Tag Approx", "Link"])
        writer.writeheader()
        writer.writerows(output_data)
        
    print("✅ Extraction complete! Check extracted_drive_links.csv")

if __name__ == '__main__':
    # Uncomment the line below to run once you have your credentials.json
    # main()
    print("Please add your credentials.json and uncomment main() to run.")
