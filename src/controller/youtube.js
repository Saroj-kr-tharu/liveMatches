const express = require('express');
const router = express.Router();
const axios = require('axios');

// API to get video details: iframe and live status
router.get('/:id', async (req, res) => {
    const videoId = req.params.id;
    // const matchId = req.params.id;

    // if (!videoId || videoId.length !== 11) {
    //     return res.status(400).json({ error: 'Invalid 11-digit YouTube video ID (stream key).' });
    // }

    try {
        // Simple check for live status by fetching the video page
        // Note: For a production app, use YouTube Data API v3 for better reliability
        
        const base64Id = videoId;
        console.log(" original =>  ", videoId)
        const newSteamId = atob(base64Id) // decypted
        console.log("decrypt=> ", newSteamId)


        const response = await axios.get(`https://www.youtube.com/watch?v=${newSteamId}`, {
            headers: {
                'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
            }
        });

        const isLive = response.data.includes('isLive') || response.data.includes('LIVE_STREAM_OFFLINE');
        const isCurrentlyLive = response.data.includes('"isLive":true');

        // Custom iframe URL (pointing to our own player route)
        const customPlayerUrl = `${req.protocol}://${req.get('host')}/api/video/player/${videoId}`;
        
        const iframe = `<iframe width="100%" height="100%" src="${customPlayerUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;

        res.json({
            videoId: newSteamId,
            matchId: "hanuman", 
            isLive: isCurrentlyLive,
            status: isCurrentlyLive ? 'Live' : 'Offline',
            iframe: iframe
        });
    } catch (error) {
        console.error('Error fetching live status:', error.message);
        res.status(500).json({ error: 'Failed to fetch video status.' });
    }
});



module.exports = router;
