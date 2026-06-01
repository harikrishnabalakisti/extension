# LinkedIn Contactout - Email & Phone Finder Extension

A Chrome extension that helps you find email addresses and phone numbers of LinkedIn profiles, similar to Contactout.

## Features

- 🔍 **Profile Detection**: Automatically detect LinkedIn profiles
- 📧 **Email Finder**: Extract email addresses from LinkedIn profiles
- 📱 **Phone Finder**: Find phone numbers from contact information
- 📋 **One-Click Copy**: Easily copy contact information to clipboard
- 📥 **Export to CSV**: Export contacts in CSV format
- 💾 **Local Storage**: Save and manage contacts locally

## Installation

1. Clone this repository
2. Open Chrome and navigate to `chrome://extensions/`
3. Enable "Developer mode" (top right corner)
4. Click "Load unpacked" and select the extension folder
5. The extension will appear in your Chrome toolbar

## Usage

1. Navigate to any LinkedIn profile
2. Click the extension icon in your toolbar
3. The extension will display the profile information
4. Click "Find Contact Info" to search for email and phone
5. Use "Copy" buttons to copy contact details
6. Use "Export" to download as CSV

## Project Structure

```
├── manifest.json           # Extension configuration
├── popup.html             # Popup UI
├── popup.css              # Popup styles
├── js/
│   ├── popup.js          # Popup logic
│   ├── content.js        # Content script for LinkedIn pages
│   └── background.js     # Background service worker
├── styles/
│   └── popup.css         # Popup styles
├── images/               # Extension icons
└── README.md             # This file
```

## How It Works

1. **Content Script** (`content.js`): Extracts profile and contact information directly from LinkedIn pages
2. **Popup Script** (`popup.js`): Handles user interactions and displays results
3. **Background Service Worker** (`background.js`): Manages storage and messaging between scripts

## Permissions

- `activeTab`: Access to the currently active tab
- `scripting`: Execute scripts on LinkedIn pages
- `storage`: Store contacts locally
- `host_permissions`: Access LinkedIn domains

## Limitations

- Currently only extracts publicly visible contact information on LinkedIn
- Email and phone must be listed on the LinkedIn profile
- Some profiles may not have public contact information

## Future Enhancements

- [ ] Integration with email verification APIs
- [ ] Bulk search capability
- [ ] Contact management dashboard
- [ ] Search history
- [ ] Filter and sorting options
- [ ] Export to multiple formats (Excel, JSON)
- [ ] Cloud sync for contacts

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## License

MIT License - feel free to use this for personal or commercial projects.

## Disclaimer

This extension is for educational and authorized use only. Make sure you comply with LinkedIn's Terms of Service and all applicable laws when using this extension.
