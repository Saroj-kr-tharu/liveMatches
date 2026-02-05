
const axios = require("axios")

class VideoStreamService  {

        
        async checkVideoIsLiveArray(videoIdArray) {
            try {
                const results = await Promise.all(
                    videoIdArray.map(async (item) => {
                        try {
                            const decryptedId = atob(item.videoId);
                            // console.log("item => ", item )
                            const response = await axios.get(`https://www.youtube.com/watch?v=${decryptedId}`, {
                                headers: {
                                    'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                                }
                            });

                            // console.log('data => ', response?.data)
                            
                            const isLive = response.data.includes('isLive') || response.data.includes('LIVE_STREAM_OFFLINE');
                            const isCurrentlyLive = response.data.includes('"isLive":true');
                        
                            return {
                                image:item.image || null , 
                                videoId: decryptedId,
                                matchId: item.matchId,
                                isLive,
                                isCurrentlyLive
                            };
                        } catch (err) {
                            return {
                                image:item.image || null , 
                                videoId: item.videoId,
                                matchId: item.matchId,
                                isLive: false,
                                isCurrentlyLive: false,
                                error: err.message
                            };
                        }
                    })
                );
            
                return results;
            
            } catch (error) {
                console.log("Something went wrong in service layer (checkVideoIsLiveArray)");
                throw error;
            }
        }




    
    async checkVideoIsLive(streamId) {
        try {
                const response = await axios.get(`https://www.youtube.com/watch?v=${streamId}`, {
                    headers: {
                        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36'
                    }
                });
        
                const isLive = response.data.includes('isLive') || response.data.includes('LIVE_STREAM_OFFLINE');
                const isCurrentlyLive = response.data.includes('"isLive":true');
            
                return {
                    isLive,
                    isCurrentlyLive
                }

        } catch (error) {
        console.log("Something went wrong in service layer (checkVideoIsLive)");
        throw error;
        }
    }

    async videoPlayer(req,streamId) {
        try {   
                const liveinfo= await this.checkVideoIsLive(streamId);
                console.log("live => ", liveinfo)

                // Custom iframe URL (pointing to our own player route)
                const customPlayerUrl = `${req.protocol}://${req.get('host')}/api/v1/player/${streamId}`;
                const iframe = `<iframe width="100%" height="100%" src="${customPlayerUrl}" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>`;

                return {
                    ...liveinfo, 
                    iframe, 
                }

        } catch (error) {
        console.log("Something went wrong in service layer (getByData)");
        throw error;
        }
    }


   
}

const videoStreamService= new VideoStreamService()
module.exports = videoStreamService;