import axios from "axios";
import * as _ from "lodash";

export default async (url, message, user) => {
  const payload = {
    ...message,
    ...user,
  };

  await axios.post(url, payload);
};
