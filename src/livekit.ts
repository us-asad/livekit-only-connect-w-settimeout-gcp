import { AccessToken } from "livekit-server-sdk";

interface LivekitTokenOptions {
    roomName: string;
    identity: string;
}

export async function createLivekitParticipantToken(options: LivekitTokenOptions) {
    const at = new AccessToken(process.env.LIVEKIT_API_KEY, process.env.LIVEKIT_API_SECRET, {
        identity: options.identity,
        ttl: '30m',
    })

    at.addGrant({ roomJoin: true, room: options.roomName })
    const jwt = await at.toJwt()

    return jwt
}