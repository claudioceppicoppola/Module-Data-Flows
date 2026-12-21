let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];

const formatItemName = (name) =>
  name.replace(/\b\w/g, (char) => char.toUpperCase());

const printReceipt = (items) => {
  console.log(
    `${"QTY".padEnd(8)}${"ITEM".padEnd(20)}TOTAL`
  );

  let totalPence = 0;

  for (const { itemName, quantity, unitPricePence } of items) {
    const lineTotalPence = quantity * unitPricePence;
    totalPence += lineTotalPence;

    const formattedName = formatItemName(itemName);
    const formattedTotal = (lineTotalPence / 100).toFixed(2);

    console.log(
      `${String(quantity).padEnd(8)}${formattedName.padEnd(20)}${formattedTotal}`
    );
  }

  console.log(`\nTotal: ${(totalPence / 100).toFixed(2)}`);
};

printReceipt(order);
