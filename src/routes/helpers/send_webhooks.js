import _ from "lodash";
import slack from "../../../config/slack.js";
import urls from "../../slack/webhookURLS.js";
import newOrderBlock from "../../slack/blocks/newOrder.js";
import newDeliveryBlock from "../../slack/blocks/newDelivery.js";
import newArrangementsBlock from "../../slack/blocks/newArrangement.js";
import newOnlineOrderBlock from "../../slack/blocks/newOnlineOrder.js";

const locations = {
  106262790459: "SB",
  88475402555: "Pomona",
  "1825 Indian Hill Boulevard": "Pomona",
  "431 W Highland Avenue": "SB",
};

export default async (order, payload) => {
  if (!_.includes(payload.tags, "orders")) return;

  let location = locations[order.location_id];

  if (!order.location_id) {
    const [shipping_line] = order.shipping_lines;
    location = locations[shipping_line.title];
  }

  let type = "orders";

  if (_.includes(_.trim(payload.tags), "delivery")) type = "delivery";
  if (
    _.includes(_.trim(payload.tags), "orders letty") ||
    _.includes(_.trim(payload.tags), "orders juan")
  )
    type = "arrangements";

  const url = urls[location][type];
  if (_.includes(_.trim(payload.tags), "online")) type = "online";

  let format_block;

  switch (type) {
    case "deliveries":
      format_block = newDeliveryBlock(order);
      break;
    case "arrangements":
      format_block = newArrangementsBlock(order);
      break;
    case "online":
      format_block = newOnlineOrderBlock(order);
      break;
    default:
      format_block = newOrderBlock(order);
      break;
  }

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
