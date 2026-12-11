const {config } = require("../config");
const Database = require("./Database");
const { Client, Routes } = require('discord.js');
class Loop {
    /** 
     * @param {Database} database
     * @param {Client} client
    */
    constructor(database, client) {
        this.db = database;
        this.client = client;
        this.playersWaiting();
    }
    playersWaiting() {
        setInterval(async () => {
            const mafiaList = await this.db.findAllMafia({
                autoPing: { $ne: null }
            });
            for(const mafia of mafiaList.filter(e => e.autoPing < Date.now())) {
                if(mafia.members.length >= 10) {
                    await this.db.editMafia(mafia._id, {
                        $set: { autoPing: null }
                    });
                    continue;
                }
                this.client.rest.post(
                    Routes.channelMessages(mafia.channels.text), {
                        body: {
                            content: `> ${config.messages.pingAuto}`,
                            components: [{
                                type: 1,
                                components: [{
                                    type: 2,
                                    label: `> ${mafia.members.length} / 10 <`,
                                    style: 5,
                                    url: `https://discord.com/channels/${config.guild}/${mafia.channels.text}/${mafia.channels.chatMessage}`
                                }]
                            }]
                        }
                    }
                )
                await this.db.editMafia(mafia._id, {
                    $set: {
                        autoPing: Date.now() + (1000 * 60 * 10)
                    }
                });
            }
        }, 10000);
    }
}
module.exports = Loop