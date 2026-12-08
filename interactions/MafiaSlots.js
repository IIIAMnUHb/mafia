const Interaction = require("../clases/Interaction");
const { Routes, ButtonInteraction } = require('discord.js');
const Service = require("../services/Services");

module.exports = class MafiaSlots extends Interaction {
    constructor() {
        super('mafia.slots');
    }
    /**
     * 
     * @param {ButtonInteraction} interaction 
     */
    async execute(interaction, subArgs) {
        
        if(!subArgs.length) {
            await interaction.showModal({
                "title": "Ограничить слоты",
                "custom_id": "mafia.slots#confirm",
                "components": [{
                    "type": 1,
                    "components": [{
                        "type": 4,
                        "custom_id": "slots",
                        "label": "Количество слотов",
                        "style": 1,
                        "min_length": 1,
                        "max_length": 2,
                        "placeholder": "от 0 до 99",
                        "required": true
                    }]
                }]
            }).catch(() => { return })
        } else if (subArgs[0] == 'confirm') {
            
            const mafia = await Service.database.findMafia({
                thread: interaction.channel?.id || interaction.channelId
            });

            const input = Number(interaction.fields.getTextInputValue('slots'));

            if(Number.isNaN(input) || input < 0 || input > 99) {
                return interaction.reply({
                    flags: ['Ephemeral'],
                    content: '> Некорректное количество слотов'
                }).catch(() => { return });
            }

            interaction.client.rest.patch(
                Routes.channel(mafia.channels.voice), {
                    body: {
                        user_limit: input
                    }
                }
            ).catch(() => { return });

            interaction.reply({
                flags: ['Ephemeral'],
                content: '> Лимит слотов успешно изменен на **'+input+' чел.**'
            }).catch(() => { return });

        }


    }
}