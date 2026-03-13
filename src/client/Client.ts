import {
  EventEmitter
} from "node:events";
import clc from "cli-color";
import WebSocket from "ws"
import axios, { Axios, AxiosRequestConfig } from "axios"

import ClientOption from "../interfaces/ClientOption";
import Negotiate from "../interfaces/Negotiate";
import Planet from "../interfaces/Planet";
import UserClient from "../structure/User";

export class Client extends EventEmitter {
  private token: string | null;
  ws?: any
  user?: any


  public constructor(option: ClientOption) {
    super()
    this.token = option?.token || null
  }

  /**
 * Masuk dan terhubung dengan klien discord
 *
 * @param {string} token - Angka pertama.
 * @returns {void} - Akan mengeluarkan hasil user.
 */

  login(token: string) {
    if (this?.token == null) {
      if (!token) throw Error("Token invalid")
      this.token = token
    }
    if (this.ws) {
      throw new Error('Client Already Run')
    }
    return this.startWebsocket()
  }

  async requestAPI(method: string, params: string, data?: any, headers?: any) {
    const object: AxiosRequestConfig = {
      method: method,
      url: "https://api.valour.gg/" + params,
      headers: {
        Authorization: `${this.token}`
      }
    }

    if (headers) {
      object.headers = {
        ...headers,
        Authorization: `${this.token}`
      }
    }

    if (data) object.data = data

    try {
      const res = await axios(object)
      return res.data
    } catch (err: any) {
      return err
    }
  }

  private async startWebsocket() {
    const negotiate: Negotiate = await this.requestAPI(
      "POST",
      "hubs/core/negotiate?negotiateVersion=1"
    )

    const wssurl = `wss://api.valour.gg/hubs/core?id=${negotiate.connectionToken}`

    this.ws = new WebSocket(wssurl)

    this.ws.onopen = () => {

      // handshake signalr
      const handshake = JSON.stringify({
        protocol: "json",
        version: 2
      }) + "\x1e"

      this.ws.send(handshake)

      this.emit("moduleLogging", "Lumine.js Connected To Websocket")
    }

    this.ws.onmessage = async ({ data }: MessageEvent) => {

      const messages = data.split("\x1e").filter(Boolean)

      for (const msg of messages) {

        let packet: any

        try {
          packet = JSON.parse(msg)
        } catch {
          continue
        }

        // handshake response
        if (Object.keys(packet).length === 0) {
          this.ws.send(JSON.stringify({ type: 6 }) + "\x1e")

          this.ws.send(JSON.stringify({
            type: 1,
            invocationId: "1",
            target: "Authorize",
            arguments: [this.token]
          }) + "\x1e")

          this.requestAPI("POST", "state")

          this.ws.send(JSON.stringify({ "type": 1, "invocationId": "2", "target": "JoinUser", "arguments": [true] }) + "\x1e")

          const user = await this.requestAPI(
            "GET",
            "api/users/me"
          )
          this.user = new UserClient(user)
          this.emit("ready", new UserClient(user, this))
          const packg = require("./../../package.json")
          console.log(
            `Bot ${clc.bold.blue(new UserClient(user, this).name)} is now online.

Thank you for using ${clc.yellow.bold(packg.name)} version ${packg.version}.

Documentation is available at
${clc.blue(`https://github.com/lumine-connect/${packg.name.split("/").slice(1)}`)}
`
          )

          continue
        } else if (packet.type === 6) {
          this.ws.send(JSON.stringify({ "type": 1, "invocationId": "3", "target": "ping", "arguments": [true] }) + "\x1e")
          this.ws.send(JSON.stringify({ "type": 8, "sequenceId": 5 }) + "\x1e")
          this.ws.send(JSON.stringify({ "type": 6, "sequenceId": 5 }) + "\x1e")
          const planets: Array<Planet> = await this.requestAPI("GET", "api/users/me/planets")
          this.ws.send(planets.map(planet => JSON.stringify({ "type": 1, "invocationId": "4", "target": "JoinPlanet", "arguments": [planet.id] }) + "\x1e").join(""))
        }
      }
    }

    this.ws.onerror = (e: any) => {
      console.log("WebSocket error:", e)
    }

    this.ws.onclose = () => {
      console.log("WebSocket closed. Reconnecting...")
      this.ws = null

      setTimeout(() => {
        this.startWebsocket()
      }, 3000)
    }
  }

  async joinPlanet(planetId: string, inviteCode: string) {
    const join = await this.requestAPI(
      "POST",
      `api/planets/${planetId}/join?inviteCode=${inviteCode}`
    ).then(x => {
      if (x.status === 400) {
        throw Error("Client was landed on this planet")
      } else if (x.status === 404) {
        throw Error("Planet not found")
      }
    })
    return join
  }
}