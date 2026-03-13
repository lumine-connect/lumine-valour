import { EventEmitter } from "node:events";
import ClientOption from "../interfaces/ClientOption";
export declare class Client extends EventEmitter {
    private token;
    ws?: any;
    user?: any;
    constructor(option: ClientOption);
    /**
   * Masuk dan terhubung dengan klien discord
   *
   * @param {string} token - Angka pertama.
   * @returns {void} - Akan mengeluarkan hasil user.
   */
    login(token: string): Promise<void>;
    requestAPI(method: string, params: string, data?: any, headers?: any): Promise<any>;
    private startWebsocket;
    joinPlanet(planetId: string, inviteCode: string): Promise<void>;
}
