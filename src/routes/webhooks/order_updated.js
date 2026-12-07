import _ from "lodash";
import shopify from "../../../config/shopify.js";
import moment from "moment";
// import update_customer from "../../utils/update_customer.js";

const GetMonthWeek = (date) => {
  var day = moment(date).day(); //6 = saturday
  var nthOfMoth = Math.ceil(moment(date).date() / 7); //1

  var currMonthName = moment(date).format("MMMM");
  return currMonthName + nthOfMoth;
};

const locations = {
  106262790459: "San Bernardino",
  88475402555: "Pomona",
  "1825 Indian Hill Boulevard": "Pomona",
  "431 W Highland Avenue": "San Bernardino",
};

export default async (req, res) => {
  res.sendStatus(200);

  const order = req.body;

  const { note, line_items, location_id, source_name, shipping_lines } = order;

  const note_test = _.split(note, "\n");
  const tags = [];

  if (source_name != "pos" && source_name != "web") tags.push("online");

  if (location_id) {
    const location_tag = locations[location_id];
    tags.push(location_tag);
  }

  if (shipping_lines && shipping_lines.length > 0) {
    const [loc] = shipping_lines;
    const location_tag = locations[loc.title];
    tags.push(location_tag);
  }

  if (!order.customer) {
    const payload = {
      tags: _.uniq(tags),
    };

    try {
      await shopify.order.update(order.id, payload);
      console.log(`Updated order: ${order.id}`);
    } catch (err) {
      console.log(`Error uploading tags for ${order.id}: ${err}`);
    }
    return;
  }

  const note_attributes = [];

  tags.push(..._.split(order.tags, ","));
  note_attributes.push(...order.note_attributes);

  _.each(note_test, (line, i) => {
    const item = _.trim(_.last(_.split(line, ": ")));
    const note_line = _.lowerCase(line);

    if (_.includes(note_line, "tag")) {
      const extra_tags = _.split(item, ",");
      tags.push(...extra_tags);
      // note_test[i] = "";
    }

    if (_.includes(note_line, "delivery time")) {
      tags.push("delivery");

      note_attributes.push({
        name: "Delivery Time",
        value: item,
      });
    }

    if (
      _.includes(note_line, "po#") ||
      _.includes(note_line, "purchase order")
    ) {
      note_attributes.push({
        name: "PO #:",
        value: item,
      });
    }
    if (_.includes(note_line, "delivery date")) {
      tags.push("delivery");

      const date = moment(item).set("year", moment().year()).format("M/D");
      const month_week = GetMonthWeek(item);
      tags.push(month_week);

      note_attributes.push({
        name: "Delivery Date",
        value: item,
      });
    }

    if (_.includes(note_line, "address")) {
      note_attributes.push({
        name: "Delivery Address",
        value: item,
      });
    }

    if (_.includes(note_line, "holiday")) {
      note_attributes.push({
        name: "Holiday",
        value: item,
      });
    }

    if (
      _.includes(note_line, "decedent") ||
      _.includes(note_line, "deceased")
    ) {
      note_attributes.push({
        name: "Decedent Name",
        value: item,
      });
    }

    if (_.includes(note_line, "drop off")) {
      const date = moment(item).set("year", moment().year()).format("M/D");
      const month_week = GetMonthWeek(item);
      tags.push(month_week);
      note_attributes.push({
        name: "Pickup Date",
        value: date,
      });
      tags.push("drop-offs");
    }

    if (
      _.includes(note_line, "pickup time") ||
      _.includes(note_line, "pick up time")
    ) {
      note_attributes.push({
        name: "Pickup Time",
        value: item,
      });
    } else if (
      _.includes(note_line, "pickup") ||
      _.includes(note_line, "pick up")
    ) {
      const date = moment(item).set("year", moment().year()).format("M/D");
      const month_week = GetMonthWeek(item);

      tags.push("orders");
      tags.push(month_week);
      note_attributes.push({
        name: "Pickup Date",
        value: date,
      });
    }
  });

  _.each(line_items, (item) => {
    const product_name = _.lowerCase(item.name);

    if (
      _.includes(product_name, "funeral") ||
      _.includes(product_name, "bridal") ||
      _.includes(product_name, "bridesmaid") ||
      _.includes(product_name, "buchon") ||
      _.includes(product_name, "arrangement") ||
      _.includes(product_name, "centerpiece") ||
      _.includes(product_name, "corsage") ||
      _.includes(product_name, "bouquet") ||
      _.includes(product_name, "boutonn")
    ) {
      if (order.note && !_.includes(product_name, "tropical bouquet")) {
        const designer =
          locations[location_id] === "San Bernardino" ? "juan" : "letty";
        tags.push(`orders ${designer}`);
        tags.push("orders");
      }
    }

    if (item.product_id == 9918894997819 || item.product_id == 9918859444539)
      tags.push("Valentine's Day");

    if (item.product_id == 10057900982587 || item.product_id == 10057897541947)
      tags.push("Mother's Day");

    if (_.includes(product_name, "floral workshop fee")) tags.push("workshop");
    if (_.includes(product_name, "orchid graduation lei") && order.note)
      tags.push("leis");

    if (
      _.includes(product_name, "bunch of 25 roses") ||
      _.includes(product_name, "spray roses / mini roses (shipped)") ||
      _.includes(product_name, "gypsophilia (shipped)")
    )
      tags.push("Farm Direct");
  });

  if (_.includes(tags, "completed")) {
    note_attributes.push({
      name: "Completion Date",
      value: moment().format("M/D/YYY"),
    });
  }

  const payload = {
    // note: _.join(note_test),
    note_attributes,
    tags: _.uniq(tags),
  };

  console.log(payload);

  try {
    await shopify.order.update(order.id, payload);
    // update_customer(order.customer, { location: locations[location_id] });
  } catch (err) {
    console.log(`Error uploading tags for ${order.id}: ${err}`);
  }
};
