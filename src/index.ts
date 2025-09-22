import { connectDB } from "./connection.ts";
import { subscribeTrading } from "./trading.ts";
import dotenv from "dotenv";

dotenv.config();

const MONGODB_URI = process.env.MONGODB_URL!;
const wallet_address = process.env.WALLET_ADDRESS!;

connectDB(MONGODB_URI);

subscribeTrading(wallet_address);

console.log("🚀 Trading monitor initializing...");