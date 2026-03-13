# Lead Discovery → Site Build + Chat Widget System

## Overview

This system discovers US local businesses without websites, builds them complete modern websites, and adds an integrated chat widget.

## Directory Structure

```
lead-discovery/
├── leads/
│   ├── leads_database.json      # All discovered leads
│   └── top5_selection.json      # Selected top 5 leads
├── websites/
│   ├── {business-name}/
│   │   ├── index.html
│   │   ├── styles.css
│   │   ├── script.js
│   │   └── assets/
├── chat-widget/
│   ├── widget.js                # Reusable chat widget
│   ├── widget.css               # Widget styles
│   └── bot-flows.json           # Conversation flows by category
├── scripts/
│   ├── discover_leads.py        # Lead discovery script
│   ├── select_top5.py           # Lead selection logic
│   └── generate_site.py         # Website generator
└── README.md                    # This file
```

## System Components

### 1. Lead Discovery (`scripts/discover_leads.py`)

Searches Google Maps, Yelp, and local directories for businesses meeting criteria:
- Located in United States
- Has address + phone number
- No working website (empty, broken, or parked domain)
- Strong reviews/activity
- High ROI categories

**Target Categories:**
- Home Services: Plumbers, electricians, HVAC, roofers, landscapers
- Health: Dentists, chiropractors, med spas, salons
- Auto: Repair, detailing, towing
- Professional: Real estate, property management
- Other: Cleaning, moving companies

### 2. Lead Selection (`scripts/select_top5.py`)

From 25+ leads, selects top 5 based on:
- Review quality and quantity
- Clear service offerings
- Visual branding potential
- Likelihood to convert

### 3. Website Generator (`scripts/generate_site.py`)

For each selected lead, produces:
- Complete sitemap
- High-end UI design
- Full page copy
- SEO pack (meta tags, JSON-LD schema)
- Responsive HTML/CSS/JS build

### 4. Chat Widget (`chat-widget/`)

Floating chat widget with:
- Category-specific conversation flows
- Lead capture (name, phone, email, ZIP, service, urgency)
- Offline-first demo mode
- Tap-to-call fallback
- Mobile-responsive design

## Usage

### Step 1: Discover Leads
```bash
python scripts/discover_leads.py --count 25 --output leads/leads_database.json
```

### Step 2: Select Top 5
```bash
python scripts/select_top5.py --input leads/leads_database.json --output leads/top5_selection.json
```

### Step 3: Generate Websites
```bash
python scripts/generate_site.py --leads leads/top5_selection.json --output websites/
```

### Step 4: Deploy
Each website is self-contained and can be deployed to any static host.

## Chat Widget Integration

The widget is automatically included in every generated website. To use standalone:

```html
<!-- Add before closing body tag -->
<link rel="stylesheet" href="chat-widget/widget.css">
<script src="chat-widget/widget.js"></script>
<script>
  ChatWidget.init({
    businessName: "Your Business",
    category: "plumber",
    phone: "+1-555-123-4567",
    colors: { primary: "#2563eb", secondary: "#1e40af" }
  });
</script>
```

## Demo Mode

The chat widget works in "no-backend demo mode" - it captures leads and shows them in the console or stores locally. For production:

1. **Form Backend**: Connect to Formspree, Netlify Forms, or custom endpoint
2. **SMS/Email**: Use Twilio, SendGrid for notifications
3. **CRM**: Integrate with HubSpot, Salesforce, etc.
4. **Live Chat**: Upgrade to Intercom, Drift, or custom WebSocket

## Sample Output

See `leads/leads_database.json` for sample leads and `websites/` for generated sites.
