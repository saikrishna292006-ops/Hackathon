function extractItemsFromTranscript(transcript, menuItems) {

  const words = transcript.split(" ");

  const items = [];

  menuItems.forEach(menuItem => {

    if (transcript.includes(menuItem.name.toLowerCase())) {

      let quantity = 1;

      words.forEach((word, index) => {
        if (!isNaN(word)) {
          if (words[index + 1] === menuItem.name.toLowerCase()) {
            quantity = parseInt(word);
          }
        }
      });

      items.push({
        name: menuItem.name,
        quantity
      });

    }

  });

  return items;
}

module.exports = { extractItemsFromTranscript };