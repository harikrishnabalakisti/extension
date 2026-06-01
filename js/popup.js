// Popup script for LinkedIn Contactout extension

document.addEventListener('DOMContentLoaded', () => {
  const profileInfo = document.getElementById('profileInfo');
  const emptyState = document.getElementById('emptyState');
  const findBtn = document.getElementById('findBtn');
  const exportBtn = document.getElementById('exportBtn');
  const emailCopy = document.getElementById('emailCopy');
  const phoneCopy = document.getElementById('phoneCopy');
  const statusMessage = document.getElementById('status');

  // Check if we're on a LinkedIn profile
  chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
    const tab = tabs[0];
    if (tab.url && tab.url.includes('linkedin.com')) {
      profileInfo.style.display = 'block';
      emptyState.style.display = 'none';
      loadProfileInfo(tab);
    } else {
      profileInfo.style.display = 'none';
      emptyState.style.display = 'block';
    }
  });

  // Find Contact Info button
  findBtn.addEventListener('click', () => {
    showStatus('Searching for contact information...', 'info');
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
      chrome.tabs.sendMessage(tabs[0].id, { action: 'findContact' }, (response) => {
        if (response && response.success) {
          document.getElementById('emailInput').value = response.email || 'Not found';
          document.getElementById('phoneInput').value = response.phone || 'Not found';
          showStatus('Contact information found!', 'success');
        } else {
          showStatus('Could not find contact information', 'error');
        }
      });
    });
  });

  // Copy to clipboard functions
  emailCopy.addEventListener('click', () => {
    copyToClipboard('emailInput', 'Email copied!');
  });

  phoneCopy.addEventListener('click', () => {
    copyToClipboard('phoneInput', 'Phone copied!');
  });

  // Export button
  exportBtn.addEventListener('click', () => {
    const email = document.getElementById('emailInput').value;
    const phone = document.getElementById('phoneInput').value;
    const name = document.getElementById('profileName').textContent;
    
    const csvData = `Name,Email,Phone\n"${name}","${email}","${phone}"`;
    downloadCSV(csvData, `${name}_contact.csv`);
    showStatus('Contact exported!', 'success');
  });
});

function loadProfileInfo(tab) {
  chrome.tabs.sendMessage(tab.id, { action: 'getProfile' }, (response) => {
    if (response && response.success) {
      document.getElementById('profileName').textContent = response.name || 'Unknown';
      document.getElementById('profileTitle').textContent = response.title || '';
      document.getElementById('profileImage').src = response.image || '';
    }
  });
}

function copyToClipboard(elementId, message) {
  const element = document.getElementById(elementId);
  const text = element.value;
  
  if (!text || text === 'Not found') {
    showStatus('Nothing to copy', 'error');
    return;
  }
  
  navigator.clipboard.writeText(text).then(() => {
    showStatus(message, 'success');
  }).catch(() => {
    showStatus('Failed to copy', 'error');
  });
}

function downloadCSV(data, filename) {
  const blob = new Blob([data], { type: 'text/csv' });
  const url = window.URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  window.URL.revokeObjectURL(url);
  document.body.removeChild(a);
}

function showStatus(message, type) {
  const statusMessage = document.getElementById('status');
  statusMessage.textContent = message;
  statusMessage.className = `status-message active ${type}`;
  
  if (type !== 'info') {
    setTimeout(() => {
      statusMessage.classList.remove('active');
    }, 3000);
  }
}
