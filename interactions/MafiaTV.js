const Interaction = require("../clases/Interaction");
const { ButtonInteraction } = require('discord.js');

module.exports = class MafiaTV extends Interaction {
    constructor() {
        super('mafia.tv');
    }
    /**
     * 
     * @param {ButtonInteraction} interaction 
     * @param {Array<string>} args 
     */
    async execute(interaction, args) {
        
        interaction.guild.scheduledEvents.delete(args[0]).catch(() => { return });
        interaction.message.delete().catch(() => { return });

    }
}