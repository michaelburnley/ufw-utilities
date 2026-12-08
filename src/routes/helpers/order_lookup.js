import shopify from "../../../config/shopify.js";
import _ from "lodash";

export default async (req, res) => {
  const { id } = req.params;

  if (!id) return res.sendString("No order id supplied");

  try {
    let shopify_order;

    if (_.includes(id, "#")) {
      const [q] = await shopify.order.list({ name: id, status: "any" });
      shopify_order = q;
    } else shopify_order = await shopify.order.get(id);

    if (req.query && req.query.p)
      shopify_order = _.pick(shopify_order, _.split(req.query.p, ","));

    return res.send(shopify_order);
  } catch (err) {
    console.log(`Error with request: ${err.message}`);
  }
};
