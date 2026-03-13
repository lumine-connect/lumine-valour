export default interface User {
    hasCustomAvatar: boolean;
    hasAnimatedAvatar: boolean;
    timeJoined: string;
    name: string;
    tag: string;
    bot: boolean;
    disabled: boolean;
    valourStaff: boolean;
    status: string | null;
    userStateCode: number;
    timeLastActive: string;
    isMobile: boolean;
    compliance: boolean;
    subscriptionType: string | null;
    priorName: string | null;
    nameChangeTime: string | null;
    version: number;
    tutorialState: number;
    ownerId: number;
    starColor1: string | null;
    starColor2: string | null;
    nameAndTag: string;
    id: number;
}
