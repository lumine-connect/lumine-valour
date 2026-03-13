export default interface Planet {
    ownerId: string;
    id: string;
    name: string;
    description: string;
    public: boolean;
    hasCustomIcon: boolean;
    hasAnimatedIcon: boolean;
    hasCustomBackground: boolean;
}
