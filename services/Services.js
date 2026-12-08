const { database } = require("../config");
const Database = require("./Database");
const Functions = require("./Functions");
const Messages = require("./Messages");
const Loop = require('./Loop')

class Services {
    async init(client) {
        this.database = await new Database(database).init();
        this.messages = new Messages();
        this.functions = new Functions();
        this.loops = new Loop(this.database, client);
        return this;
    }
}

module.exports = new Services();