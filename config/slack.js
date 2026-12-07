import slackChat from "@slack/web-api";
import slackWebhook from "@slack/webhook";

const { SLACK_APP_TOKEN } = process.env;
const { WebClient } = slackChat;
const { IncomingWebhook } = slackWebhook;

const slack = new WebClient(SLACK_APP_TOKEN);

const sendMessage = async (payload, conversationId) => {
  slack.chat.postMessage({
    ...payload,
    channel: conversationId,
  });
  console.log(
    `Successfully send message ${result.ts} in conversation ${conversationId}`,
  );
};

const sendWebhook = async (url, payload) => {
  const webhook = new IncomingWebhook(url);

  try {
    await webhook.send(payload);
  } catch (err) {
    console.log(`Error sending to webhook: ${err}`);
  }
};

export default {
  message: sendMessage,
  webhook: sendWebhook,
};
