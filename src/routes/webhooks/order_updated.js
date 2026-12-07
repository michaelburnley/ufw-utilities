import shopify from "../../../config/shopify.js";
import formatOrder from "../helpers/format_order.js";

export default async (req, res) => {
  res.sendStatus(200);

  const order = req.body;

  const payload = formatOrder(order);

  try {
    await shopify.order.update(order.id, payload);
  } catch (err) {
    console.log(`Error uploading tags for ${order.id}: ${err}`);
  }
};
