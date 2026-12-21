const { ElevenLabsClient } = require("elevenlabs");
const fs   = require("fs");
const path = require("path");
const os   = require("os");

let _client = null;

function getClient() {
    if (!_client) {
        _client = new ElevenLabsClient({ apiKey: process.env.ELEVENLABS_API_KEY });
    }
    return _client;
}

async function transcribeAudio(audioBuffer, mimeType = "audio/webm") {
    const ext = mimeType.includes("wav")  ? ".wav"
              : mimeType.includes("mp4")  ? ".mp4"
              : mimeType.includes("mpeg") || mimeType.includes("mp3") ? ".mp3"
              : ".webm";

    const tempPath = path.join(os.tmpdir(), `stt_${Date.now()}${ext}`);
    fs.writeFileSync(tempPath, audioBuffer);

    try {
        const result = await getClient().speechToText.convert({
            file: fs.createReadStream(tempPath),
            model_id: "scribe_v1",
            language_code: "en"
        });
        return result.text || "";
    } finally {
        fs.unlinkSync(tempPath);
    }
}

module.exports = { transcribeAudio };
