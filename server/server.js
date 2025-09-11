require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDb = require('./utils/db');
const adminRoute = require('./routes/adminRoute');
const authRouter = require('./routes/authRoute');
const MeetingRouter = require('./routes/MeetingRouter');
const slotRouter = require('./routes/slotRouter');  

const app = express();
app.use(express.json());

const allowedOrigins = ["http://localhost:5173"];

app.use(cors({
  origin: allowedOrigins,
  methods: ["GET", "POST", "PUT", "DELETE", "PATCH", "HEAD"],
  allowedHeaders: ["Content-Type", "Authorization"],
  credentials: true,
}));

app.use("/api/admin", adminRoute);
app.use("/api/auth", authRouter);
app.use("/api/meetings", MeetingRouter);
app.use("/api/slots",slotRouter);

const PORT = process.env.PORT || 3000;

connectDb().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running at port: ${PORT}`);
  });
});
