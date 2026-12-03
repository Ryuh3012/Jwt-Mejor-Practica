import { config } from "dotenv";

config()

export const dataBaseUrl = process.env.DATA_BASE
export const jwt_Secret = process.env.JWT_SECRET

