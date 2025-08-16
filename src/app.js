function updateClock() {
  const now = new Date();
  const hours = String(now.getHours()).padStart(2, '0');
  const minutes = String(now.getMinutes()).padStart(2, '0');
  document.getElementById('clock').textContent = `${hours}:${minutes}`;
}

// Initial call
updateClock();

// Update every minute
setInterval(updateClock, 60000);

const notes = document.getElementById('notes');

// Load saved notes
chrome.storage.sync.get(['userNotes'], function(result) {
  if (result.userNotes) {
    notes.value = result.userNotes;
  }
});

// Save notes on input
notes.addEventListener('input', () => {
  chrome.storage.sync.set({ userNotes: notes.value });
});