const { ServerErrosCodes, SucessCode } = require('../utlis/ServerCodes');
const {videoStreamSVC} = require("../services/index")

class VideoStreamCtrl {

    async playerById(req, res) {
        try {
            const videoId = req.params.id;
            res.render('player', { videoId });

        } catch (error) {
            console.log('Something went wrong in ctrl (playerById)', error);
            return res.status(ServerErrosCodes.NOT_IMPLEMENTED).json({
                message: "Failed to playerById ",
                success: false,
                data: {},
                err: error.message || error,
            });
        }
    }
    
    async cardGen(req, res) {
        try {
                // Support both GET (query params) and POST (body)
                const { title, image, streamKey } = req.method === 'GET' ? req.query : req.body;

                if (!title || !image || !streamKey) {
                    return res.status(400).json({ error: 'Missing title, image, or streamKey parameters.' });
                }

                // Return the card HTML as part of a JSON response
                // or just render it directly
                if (req.query.format === 'json') {
                    const cardHtml = `<div class="match-card">...</div>`; // We'll build this in EJS
                    return res.json({ title, image, streamKey, cardHtml });
                }

                res.render('card', { title, image, streamKey });

        } catch (error) {
            console.log('Something went wrong in ctrl (playerById)', error);
            return res.status(ServerErrosCodes.NOT_IMPLEMENTED).json({
                message: "Failed to playerById ",
                success: false,
                data: {},
                err: error.message || error,
            });
        }
    }
    
    async videoStream(req, res) {
        try {
            
                const videoId = req.params.id;
                // const matchId = req.params.id;
            
                // if (!videoId || videoId.length !== 11) {
                //     return res.status(400).json({ error: 'Invalid 11-digit YouTube video ID (stream key).' });
                // }
            
                    // Simple check for live status by fetching the video page
                    // Note: For a production app, use YouTube Data API v3 for better reliability
                    const newSteamId = atob(videoId) // decypted
                    console.log("decrypt=> ", newSteamId)

                    const response = await videoStreamSVC.videoPlayer(req, newSteamId)
            
                    console.log("response => ", response)
                    res.json({
                        videoId: newSteamId,
                        matchId: "hanuman", 
                        ...response
                    });


        } catch (error) {
            console.log('Something went wrong in ctrl (playerById)', error);
            return res.status(ServerErrosCodes.NOT_IMPLEMENTED).json({
                message: "Failed to playerById ",
                success: false,
                data: {},
                err: error.message || error,
            });
        }
    }
    

    async streamCheck(req, res) {
        try {

            const videoId = req.params.id;
            const {videoIdArray} = req?.body; 
            let results; 

            // console.log("videoid= > ", videoIdArray)

            if (videoIdArray && Array.isArray(videoIdArray) && videoIdArray.length > 0) {
                results = await videoStreamSVC.checkVideoIsLiveArray(videoIdArray);
                return res.json({ 
                    success: true,
                    count: results.length,
                    results 
                });
            }

            else{
                console.log("video id = >", videoId)
                const newSteamId = atob(videoId) // decypted
                console.log("decrypt=> ", newSteamId)
                const response = await videoStreamSVC.checkVideoIsLive(newSteamId)
    
                console.log("response => ", response)
                res.json({
                    videoId: newSteamId,
                    matchId: "hanuman", 
                    ...response
                });

            }


        } catch (error) {
            console.log('Something went wrong in ctrl (streamCheck)', error);
            return res.status(ServerErrosCodes.NOT_IMPLEMENTED).json({
                message: "Failed to streamCheck",
                success: false,
                data: {},
                err: error.message || error,
            });
        }
    }



}


const videoStreamCtrl = new VideoStreamCtrl();
module.exports = videoStreamCtrl;