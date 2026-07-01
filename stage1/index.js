require("dotenv").config();
const axios = require("axios");

const ACCESS_TOKEN = process.env.ACCESS_TOKEN;

// Notification type weights
const weights = {
  Placement: 3,
  Result: 2,
  Event: 1,
};

async function getPriorityNotifications() {
  try {
    const response = await axios.get(
      "http://4.224.186.213/evaluation-service/notifications",
      {
        headers: {
          Authorization: `Bearer ${ACCESS_TOKEN}`,
        },
      }
    );

    const notifications = response.data.notifications;

    // Sort by weight first, then by latest timestamp
    notifications.sort((a, b) => {
      if (weights[b.Type] !== weights[a.Type]) {
        return weights[b.Type] - weights[a.Type];
      }

      return new Date(b.Timestamp) - new Date(a.Timestamp);
    });

    // Get Top 10
    const top10 = notifications.slice(0, 10);

    console.log("\n===== TOP 10 PRIORITY NOTIFICATIONS =====\n");

    top10.forEach((notification, index) => {
      console.log(`${index + 1}.`);
      console.log(`Type      : ${notification.Type}`);
      console.log(`Message   : ${notification.Message}`);
      console.log(`Timestamp : ${notification.Timestamp}`);
      console.log(`ID        : ${notification.ID}`);
      console.log("--------------------------------------");
    });

  } catch (error) {
    if (error.response) {
      console.log(error.response.data);
    } else {
      console.log(error.message);
    }
  }
}

getPriorityNotifications();