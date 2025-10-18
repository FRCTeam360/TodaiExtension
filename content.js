// Function to replace Team 360 rank with TODAI
function replaceTeam360() {
  // Find all links that point to team 360
  const teamLinks = document.querySelectorAll('a[href*="/team/360/"]');

  teamLinks.forEach((link) => {
    // Navigate to the parent tr element
    const row = link.closest("tr");
    const tableId = link.closest("table") ? link.closest("Table").id : "";
    if (row && tableId === "rankingsTable") {
      // Find the first td in the row (the rank cell)
      const rankCell = row.querySelector("td:first-child");
      if (rankCell) {
        rankCell.textContent = "TODAI";
      }
    }
  });
}

// Run the replacement when the page loads
replaceTeam360();

// Watch for dynamic content changes (for pages that load content via JavaScript)
const observer = new MutationObserver((mutations) => {
  replaceTeam360();
});

// Start observing the document for changes
observer.observe(document.body, {
  childList: true,
  subtree: true,
});
