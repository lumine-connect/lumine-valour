import User from "../interfaces/User";
export default class UserClient {
    id: number;
    name: string;
    tag: string;
    nameAndTag: string;
    hasCustomAvatar: boolean;
    hasAnimatedAvatar: boolean;
    bot: boolean;
    disabled: boolean;
    valourStaff: boolean;
    status: string | null;
    userStateCode: number;
    isMobile: boolean;
    compliance: boolean;
    subscriptionType: string | null;
    priorName: string | null;
    nameChangeTime: string | null;
    starColor1: string | null;
    starColor2: string | null;
    ownerId: number;
    version: number;
    tutorialState: number;
    timeJoined: string;
    timeLastActive: string;
    constructor(user: User, client?: any);
}
