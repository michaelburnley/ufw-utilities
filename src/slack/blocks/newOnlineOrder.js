import _ from "lodash";

export default (data) => {
  const line_items = _.map(data.line_items, (item) => {
    const arr = [];

    const [name, customer_type] = _.split(item.name, " - ");

    arr.push({
      type: "raw_text",
      text: name,
    });

    if (item.properties) {
      const [prop] = item.properties;

      const text = prop ? `${prop.name}: ${prop.value}` : " ";

      arr.push({
        type: "raw_text",
        text,
      });
    }

    arr.push({
      type: "raw_text",
      text: `${item.quantity}`,
    });

    return arr;
  });

  const date_obj = _.find(data.note_attributes, (item) =>
    _.includes(_.lowerCase(item.name), "date"),
  );

  const header = [
    {
      type: "raw_text",
      text: "Item Name",
    },
    {
      type: "raw_text",
      text: "Item Details",
    },
    {
      type: "raw_text",
      text: "Item QTY",
    },
  ];

  const template = {
    type: "data_table",
    caption: "Items",
    block_id: `items${data.id}`,
    rows: [header, ...line_items],
  };

  const blocks = [
    {
      type: "header",
      text: {
        type: "plain_text",
        text: `💻 New Online Order | ${data.name}`,
        emoji: true,
      },
      level: 1,
      block_id: `header${data.id}`,
    },
    {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "text",
              text: `${date_obj.name || "Pickup Date"}: `,
              style: {
                bold: true,
              },
            },
            {
              type: "text",
              text: `${date_obj.value || "No Date"}\n`,
            },
          ],
        },
      ],
    },
    {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "text",
              text: "Name: ",
              style: {
                bold: true,
              },
            },
            {
              type: "text",
              text: `${data.customer.first_name} ${data.customer.last_name}\n`,
            },
          ],
        },
      ],
    },
    {
      type: "context",
      elements: [
        {
          type: "mrkdwn",
          text: `Phone: <tel:${data.customer.phone}|${data.customer.phone}>`,
        },
      ],
    },
    {
      type: "rich_text",
      elements: [
        {
          type: "rich_text_section",
          elements: [
            {
              type: "text",
              text: `Note`,
              style: {
                bold: true,
              },
            },
          ],
        },
        {
          type: "rich_text_preformatted",
          elements: [
            {
              type: "text",
              text: `${data.note}`,
            },
          ],
        },
      ],
    },
    template,
    {
      type: "context",
      block_id: `link${data.id}`,

      elements: [
        {
          type: "mrkdwn",
          text: `<https://admin.shopify.com/store/unitedflower/orders/${data.id}|View Order in Shopify>`,
        },
      ],
    },
  ];

  return blocks;
};
