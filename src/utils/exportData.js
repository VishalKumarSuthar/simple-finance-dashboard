export const exportToCSV = (transactions) => {
  const headers = ['ID', 'Date', 'Description', 'Amount', 'Category', 'Type'];
  const rows = transactions.map((t) => [
    t.id,
    t.date,
    `"${t.description}"`,
    t.amount,
    t.category,
    t.type,
  ]);

  const csvContent = [headers, ...rows].map((r) => r.join(',')).join('\n');
  downloadFile(csvContent, 'transactions.csv', 'text/csv');
};

export const exportToJSON = (transactions) => {
  const jsonContent = JSON.stringify(transactions, null, 2);
  downloadFile(jsonContent, 'transactions.json', 'application/json');
};

function downloadFile(content, filename, mimeType) {
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  a.click();
  URL.revokeObjectURL(url);
}
