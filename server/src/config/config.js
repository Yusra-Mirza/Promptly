import dotenv from "dotenv";
dotenv.config();
// console.log("Config MONGO_URI:", process.env.MONGO_URI);
const config = {
  PORT: process.env.PORT || 8000,
  MONGO_URI: process.env.MONGO_URI,
  ACCESS_TOKEN_SECRET: process.env.ACCESS_TOKEN_SECRET,
  REFRESH_TOKEN_SECRET: process.env.REFRESH_TOKEN_SECRET,
};
if (
  !config.MONGO_URI ||
  !config.ACCESS_TOKEN_SECRET ||
  !config.REFRESH_TOKEN_SECRET
) {
  throw new Error("Missing required environment variables in .env");
}
export default config;