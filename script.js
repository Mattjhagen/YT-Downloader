const youtubeLinkInput = document.getElementById('youtube-link');
const downloadMp4Button = document.getElementById('download-mp4');
const downloadMp3Button = document.getElementById('download-mp3');

downloadMp4Button.addEventListener('click', () => {
    const youtubeLink = youtubeLinkInput.value;
    if (youtubeLink) {
        download('mp4', youtubeLink);
    }
});

downloadMp3Button.addEventListener('click', () => {
    const youtubeLink = youtubeLinkInput.value;
    if (youtubeLink) {
        download('mp3', youtubeLink);
    }
});

function download(format, youtubeLink) {
    fetch('http://127.0.0.1:5000/download', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ format, youtube_link: youtubeLink })
    })
    .then(response => response.json())
    .then(data => {
        if (data.file_path) {
            const downloadLink = document.createElement('a');
            downloadLink.href = `http://127.0.0.1:5000/downloads/${data.file_path}`;
            downloadLink.download = data.file_path;
            document.body.appendChild(downloadLink);
            downloadLink.click();
            document.body.removeChild(downloadLink);
        } else {
            alert(data.message || data.error);
        }
    })
    .catch(error => {
        console.error('Error:', error);
        alert('An error occurred. Please try again.');
    });
}