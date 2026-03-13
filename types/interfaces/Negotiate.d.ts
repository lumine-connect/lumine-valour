export default interface Negotiate {
    negotiateVersion: number;
    connectionId: string;
    connectionToken: string;
    anvailableTransports: Array<any>;
}
