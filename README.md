# Google Token Generator Sample Project

This project demonstrates how to authenticate and interact with Google APIs using a service account. It's a Node.js application that shows how to generate an access token for Google Analytics API using service account credentials.

## Prerequisites

- Node.js (v14 or later)
- npm (comes with Node.js)
- A Google Cloud Platform (GCP) project with the Google Analytics API enabled
- A service account with appropriate permissions

## Setup

1. Clone this repository:
   ```bash
   git clone <repository-url>
   cd <repository-name>
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up your Google Cloud credentials:
   - Go to the [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable the Google Analytics API
   - Create a service account and download the JSON key file
   - Rename the downloaded file to `credentials.json` and place it in the project root

## Usage

Run the application:
```bash
node app.js
```

This will authenticate with Google's servers and print an access token to the console if successful.

## Project Structure

- `app.js` - Main script that demonstrates Google API authentication
- `credentials.json.example` - Example structure of the required credentials file
- `package.json` - Project dependencies and configuration

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.
