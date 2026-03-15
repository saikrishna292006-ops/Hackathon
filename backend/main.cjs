async function processVoiceIntent(transcript, history, menuItems) {

  const text = transcript.toLowerCase();

  let type = "conversation";
  let items = [];
  let response_text = "I'm here to help! What would you like to order?";

  // Greeting
  if (text.includes("hello") || text.includes("hi")) {
    response_text = "Hello! What would you like to order today?";
  }

  // Recommendation
  else if (text.includes("recommend")) {
    response_text = "Our burgers and fries are very popular.";
  }

  // Cancel order
  else if (text.includes("cancel")) {
    type = "order";
    response_text = "Your order has been cancelled.";
  }

  // Order detection
  else if (text.includes("order") || text.includes("add") || /\d/.test(text)) {

    type = "order";

    menuItems.forEach((menuItem) => {

      const name = menuItem.name.toLowerCase();

      if (text.includes(name)) {

        let quantity = 1;

        const match = text.match(/(\d+)/);
        if (match) {
          quantity = parseInt(match[1]);
        }

        items.push({
          name: menuItem.name,
          quantity
        });

      }

    });

    if (items.length > 0) {

      const itemNames = items
        .map(i => `${i.quantity} ${i.name}`)
        .join(", ");

      response_text = `Sure! I've added ${itemNames} to your order.`;

    } else {

      response_text = "What item would you like to order?";

    }

  }

  return {
    type,
    confidence: 0.9,
    items,
    response_text
  };

}

module.exports = { processVoiceIntent };