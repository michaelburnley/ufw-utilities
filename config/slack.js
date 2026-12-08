import slackChat from "@slack/web-api";
import slackWebhook from "slack/webhook";

const { SLACK_APP_TOKEN, SLACK_WEBHOOK_URL } = process.env;
const { WebClient } = slackChat;
const { IncomingWebhook } = slackWebhook;

const web = new WebClient(SLACK_APP_TOKEN);
const webhook = new IncomingWebhook(SLACK_WEBHOOK_URL);

const sendMessage = async (payload, conversationId) => {
  slackChat.chat.postMessage({
    ...payload,
    channel: conversationId,
  });
  console.log(
    `Successfully send message ${result.ts} in conversation ${conversationId}`,
  );
};

const sendWebhook = async (payload) => {
  await webhook.send(payload);
};

export default {
  sendMessage,
  sendWebhook,
};
