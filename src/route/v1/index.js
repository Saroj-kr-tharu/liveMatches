const express = require("express");
const router = express.Router();

const {videoStreamCtrl} = require('../../controller/index')

router.get('/ping', (req, res) => {
    res.status(200).json({ message: 'pong', status: 'ok' });
});

router.get('/player/:id',  videoStreamCtrl.playerById);
router.post('/card', videoStreamCtrl.cardGen);
router.post('/video/live', videoStreamCtrl.streamCheck);
router.post('/video/:id', videoStreamCtrl.videoStream);
router.post('/video/live/:id', videoStreamCtrl.streamCheck);



module.exports = router; 

