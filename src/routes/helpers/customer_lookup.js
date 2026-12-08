import shopify from "../../../config/shopify.js";
import _ from "lodash";

export default async (req, res) => {
  const { id } = req.params;

  try {
    let customer;

    if (id) {
      customer = await shopify.customer.get(id);
      return res.send(customer);
    }

    const { phone, email } = req.query;

    const [q] = await shopify.customer.list({
      phone,
      email,
    });
    customer = q;

    return res.send(customer);
  } catch (err) {
    console.log(`Error with request: ${err.message}`);
  }
};
