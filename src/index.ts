
import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async ()=>{
    app.event('member_joined_channel', async ({event, say})=> {
        if(event.channel === process.env.CHANNEL_ID){
            await say(`welcome <@${event.user}>, our cult has a new member 🗿🍷 `)
        }
    });
    await app.start(process.env.PORT || 3000);
    app.logger.info('your slack bot is running')
})();
app.message(/^(chad|goat).*/, async ({ context, say }) => {
  
  const name = context.matches[0];

  await say(`I am the ${name}, you are not`);
});
app.command('/uppercase', async ({ command, ack, respond}) => {
  
  await ack();

  await respond (command.text.toUpperCase() || 'write something after `/uppercase`');

});