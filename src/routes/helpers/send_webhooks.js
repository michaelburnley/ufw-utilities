import _ from "lodash";
import slack from "../../../config/slack.js";
import urls from "../../slack/webhookURLS.js";
import block from "../../slack/blocks/newOrder.js";

const locations = {
  106262790459: "SB",
  88475402555: "Pomona",
};

export default async (order, payload) => {
  if (!_.includes(payload.tags, "orders")) return;

  const location = locations[order.location_id];

  const type = _.includes(payload.tags, "delivery") ? "deliveries" : "orders";

  const url = urls[location][type];

  const format_block = block(order);

  console.log(location);
  console.log(url);
  console.log(format_block);

  try {
    await slack.webhook(url, {
      text: "New Order Placed",
      blocks: format_block,
    });
  } catch (err) {
    console.log(err);
    console.log(`Error sending webhook to Slack: ${err}`);
  }
};
