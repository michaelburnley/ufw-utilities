const {
  SLACK_WEBHOOK_SB_ORDERS,
  SLACK_WEBHOOK_SB_ARR,
  SLACK_WEBHOOK_SB_DELIVERIES,
} = process.env;

export default {
  SB: {
    orders: SLACK_WEBHOOK_SB_ORDERS,
    arrangements: SLACK_WEBHOOK_SB_ARR,
    deliveries: SLACK_WEBHOOK_SB_DELIVERIES,
  },
};
