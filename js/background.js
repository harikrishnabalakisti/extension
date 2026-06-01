// Background service worker for LinkedIn Contactout extension

chrome.runtime.onInstalled.addListener(() => {
  console.log('LinkedIn Contactout extension installed');
  
  // Initialize storage
  chrome.storage.local.get(['contacts'], (result) => {
    if (!result.contacts) {
      chrome.storage.local.set({ contacts: [] });
    }
  });
});

// Listen for messages from popup or content scripts
chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'saveContact') {
    saveContact(request.contact);
    sendResponse({ success: true });
  } else if (request.action === 'getContacts') {
    getContacts(sendResponse);
  }
});

function saveContact(contact) {
  chrome.storage.local.get(['contacts'], (result) => {
    const contacts = result.contacts || [];
    contacts.push({
      ...contact,
      savedAt: new Date().toISOString()
    });
    chrome.storage.local.set({ contacts });
  });
}

function getContacts(callback) {
  chrome.storage.local.get(['contacts'], (result) => {
    callback(result.contacts || []);
  });
}
