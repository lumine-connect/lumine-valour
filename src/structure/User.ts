import User from "../interfaces/User"

export default class UserClient {
    id: number
    name: string
    tag: string
    nameAndTag: string
    hasCustomAvatar: boolean
    hasAnimatedAvatar: boolean
    bot: boolean
    disabled: boolean
    valourStaff: boolean
    status: string | null
    userStateCode: number
    isMobile: boolean
    compliance: boolean
    subscriptionType: string | null
    priorName: string | null
    nameChangeTime: string | null
    starColor1: string | null
    starColor2: string | null
    ownerId: number
    version: number
    tutorialState: number
    timeJoined: string
    timeLastActive: string

    constructor(user: User, client?: any) {
        this.id = user?.id
        this.name = user?.name
        this.tag = user?.tag
        this.nameAndTag = user?.nameAndTag
        this.hasCustomAvatar = user?.hasCustomAvatar
        this.hasAnimatedAvatar = user?.hasAnimatedAvatar
        this.bot = user?.bot
        this.disabled = user?.disabled
        this.valourStaff = user?.valourStaff
        this.status = user?.status
        this.userStateCode = user?.userStateCode
        this.isMobile = user?.isMobile
        this.compliance = user?.compliance
        this.subscriptionType = user?.subscriptionType
        this.priorName = user?.priorName
        this.nameChangeTime = user?.nameChangeTime
        this.starColor1 = user?.starColor1
        this.starColor2 = user?.starColor2
        this.ownerId = user?.ownerId
        this.version = user?.version
        this.tutorialState = user?.tutorialState
        this.timeJoined = user?.timeJoined
        this.timeLastActive = user?.timeLastActive
    }
}