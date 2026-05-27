import express from "express";
import dotenv from "dotenv";
import cookieParser from "cookie-parser";
import usersRoute from "./routes/users.js";
import logger from "./middleware/logger.js";
import cors from "cors";
const app = express();
dotenv.config();

// Middlewares
app.use(
  cors({
    origin: process.env.CLIENT_URL,
    // weather to allow cookies and headers and auth sessions to pass between FE and BE
    credentials: true,
  }),
);
app.use(logger);
app.use(express.urlencoded({ extended: true }));
app.use(express.json());
app.use(cookieParser());

app.get("/", (req, res) => {
  return res.json({ message: "Success!" });
});

// connect users route here
app.use("/users", usersRoute);

app.listen(process.env.PORT || 4400, () => {
  console.log(`Server is listening on port ${process.env.PORT}`);
});
