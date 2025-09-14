# YouTube Downloader

A simple web-based application to download YouTube videos as MP4 or MP3 files.

## Disclaimer

This is not a native Android APK file. It is a web application that runs in your browser. The instructions below will guide you on how to run this application on your Android device using Termux.

## Prerequisites

*   [Termux](https://f-droid.org/en/packages/com.termux/) installed on your Android device.

## Installation

1.  Open Termux and run the following command to clone the repository:

    ```bash
    git clone <repository_url>
    ```

2.  Navigate to the project directory:

    ```bash
    cd yt-dl-app
    ```

3.  Install the required dependencies:

    ```bash
    pkg install python ffmpeg -y
    pip install -r requirements.txt
    ```

## Running the Application

1.  Start the server:

    ```bash
    python server.py &
    ```

2.  Open the application in your browser:

    ```bash
    termux-open index.html
    ```

3.  The application will be running at `http://127.0.0.1:5000`.

## How to Use

1.  Paste a YouTube link into the input field.
2.  Click on "Download MP4" or "Download MP3" to start the download.
3.  The downloaded files will be saved in the `downloads` directory.

## Stopping the Server

To stop the server, you need to find the process ID (PID) of the running server and kill it.

1.  Find the PID:

    ```bash
    ps -ef | grep server.py
    ```

2.  Kill the process:

    ```bash
    kill <PID>
    ```
