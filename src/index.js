const express = require("express");
const cors = require("cors");
const path = require("path");
const {PORT} = require("./config/server.config")
const Routes = require('./route/index');

const {videoStreamSVC} = require("./services/index")

const app = express();

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.set("view engine", "ejs");
app.set("views", path.join(__dirname, "views"));
app.use(express.static(path.join(__dirname, "public")));


// Routes
app.use('/api', Routes);


// home page 
app.get('/', async (req, res) => {
  // Sample matches data - replace with database query
  const matches = [
    {
      image: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800',
      videoId: "Z3k2MFJ5NUZpSDA", 
      matchId: 'India vs Australia - T20 World Cup', 
    },
    {
      image: 'https://images.unsplash.com/photo-1624526267942-ab0ff8a3e972?w=800',
      videoId: "RHJ6cjJ4bWgxRGs", 
      matchId: 'England vs Pakistan - Test Match', 
    },
    {
      image: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800',
      videoId: 'R0ItUGRKVlUtRXM', 
      matchId: 'South Africa vs New Zealand', 
    }
  ];

  const response = await videoStreamSVC.checkVideoIsLiveArray(matches);
  // console.log("response => ", response)

  res.render('home', { matches:response });
});


app.listen(PORT, () => {

  console.log(`Server is running on http://localhost:${PORT}`);
});
