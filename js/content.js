// Content script for LinkedIn Contactout extension

chrome.runtime.onMessage.addListener((request, sender, sendResponse) => {
  if (request.action === 'getProfile') {
    const profile = extractProfileInfo();
    sendResponse({ success: true, ...profile });
  } else if (request.action === 'findContact') {
    const contact = findContactInfo();
    sendResponse({ success: true, ...contact });
  }
});

function extractProfileInfo() {
  try {
    // Extract profile name
    const nameElement = document.querySelector('h1[data-test-id="top-card-profile-info"]');
    const name = nameElement ? nameElement.textContent.trim() : 'Unknown';

    // Extract profile title
    const titleElement = document.querySelector('div[data-test-id="top-card-profile-headline"]');
    const title = titleElement ? titleElement.textContent.trim() : '';

    // Extract profile image
    const imageElement = document.querySelector('img[alt="profile photo"]');
    const image = imageElement ? imageElement.src : '';

    return { name, title, image };
  } catch (error) {
    console.error('Error extracting profile info:', error);
    return { name: 'Unknown', title: '', image: '' };
  }
}

function findContactInfo() {
  try {
    let email = '';
    let phone = '';

    // Look for contact information in the About section
    const aboutSection = document.querySelector('section[data-test-id="top-card-about-component"]');
    if (aboutSection) {
      const links = aboutSection.querySelectorAll('a');
      links.forEach(link => {
        const href = link.getAttribute('href') || '';
        const text = link.textContent.trim();

        if (href.includes('mailto:')) {
          email = text;
        } else if (href.includes('tel:')) {
          phone = text;
        }
      });
    }

    // Look for email in contact info
    const contactLinks = document.querySelectorAll('a[href^="mailto:"]');
    if (contactLinks.length > 0 && !email) {
      email = contactLinks[0].textContent.trim();
    }

    // Look for phone in contact info
    const phoneLinks = document.querySelectorAll('a[href^="tel:"]');
    if (phoneLinks.length > 0 && !phone) {
      phone = phoneLinks[0].textContent.trim();
    }

    return { email, phone };
  } catch (error) {
    console.error('Error finding contact info:', error);
    return { email: '', phone: '' };
  }
}
