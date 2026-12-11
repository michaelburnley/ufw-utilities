import formatOrder from "../helpers/format_order.js";
import shopify from "../../../config/shopify.js";
import _ from "lodash";
import sendWebhooks from "../helpers/send_webhooks.js";

export default async (req, res) => {
  res.sendStatus(200);

  const order = req.body;

  // const order = await shopify.order.get(19099149566267);

  const payload = formatOrder(order);

  await sendWebhooks(order, payload);

  try {
    await shopify.order.update(order.id, payload);
  } catch (err) {
    console.log(`Error uploading tags for ${order.id}: ${err.message}`);
  }
};
