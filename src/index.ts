import dotenv from "dotenv"
dotenv.config()

import { createLivekitParticipantToken } from "./livekit";
import { Room } from "@livekit/rtc-node";
import express from "express"

export const makeCall = async () => {
    const roomName = `m-exp-v1-only-connect-settimeout-gcp-${Date.now()}`
    console.log(`process STARTED: ${roomName}`);
    const room = new Room()
    try {
        // INIT: LIVEKIT
        const serviceToken = await createLivekitParticipantToken({
            roomName,
            identity: "service",
        });
        await room.connect(process.env.LIVEKIT_URL!, serviceToken);

        await new Promise((resolve) => setTimeout(resolve, 1.5 * 60 * 1000));
    } catch (ex) {
        console.error(`process FAILED: ${roomName}`, ex);
    }

    try {
        await room.disconnect()
    } catch (ex) {
        console.error(`Participant disconnected error: ${roomName}`, ex);
    }
    console.log(`process SUCCESSFULLY ENDED: ${roomName}`);
}
const runOne = async () => {
    while (true) {
        await makeCall();
    }
}
const runAll = async () => {
    runOne()
    await new Promise((resolve) => setTimeout(resolve, 2000));
    runOne()
    await new Promise((resolve) => setTimeout(resolve, 2000));
    runOne()
    await new Promise((resolve) => setTimeout(resolve, 2000));
    runOne()
    await new Promise((resolve) => setTimeout(resolve, 2000));
    runOne()
    await new Promise((resolve) => setTimeout(resolve, 2000));
}
runAll();

const app = express();
const port = process.env.PORT
if (!port) {
    throw new Error("PORT is not defined");
}
app.listen(port, () => {
    console.log("Server started on port", port);
})