import { NATIVE_MINT } from "@solana/spl-token";
import { LAMPORTS_PER_SOL, PublicKey } from "@solana/web3.js";

import { sendTelegramMessage } from "./telegram.ts";
import { Trading } from "./models/TradingModel.ts";
import { formatCryptoAddress } from "./utils/format.ts";

import { connection } from "./Config.ts";

const explorerUrl = "https://solscan.io/tx/";
const walletUrl = `https://solscan.io/account/`;

export const subscribeTrading = (key: string) => {
    console.log("Subscribe to trading events for key:", key);

    const anaylzeSignature = async (log: any) => {
        try {
            const signature = log.signature; // <- get from logs
            const txn = await connection.getParsedTransaction(signature, {
                maxSupportedTransactionVersion: 0,
                commitment: "confirmed",
            });

            if (!txn) {
                console.log(`Failed to fetch transaction for signature ${signature}`);
                return;
            }

            console.log("preTokenBalances", txn.meta?.preTokenBalances);
            console.log("postTokenBalances", txn.meta?.postTokenBalances);
            console.log("innerInstructions", txn.meta?.innerInstructions);
            console.log("logMessages", txn.meta?.logMessages);
            const message = `
🔔 <b>New Transaction Detected!</b>

🔗 <a href="${explorerUrl + signature}">View Transaction</a>

⏰ ${new Date().toLocaleString()}
`;

            await sendTelegramMessage(message);
        } catch (err) {
            console.error("Error analyzing signature:", err);
        }
    };

    return connection.onLogs(new PublicKey(key), anaylzeSignature, "processed");
};


const getDeltaAmount = (signer: string, preData: any[], postData: any[]) => {
    console.log("signers", signer);
    console.log("preData", preData);
    console.log("postData", postData);
};