/**
 * Lead Capture Chat Widget
 * Offline-first demo mode with category-specific conversation flows
 * 
 * Usage:
 * <script src="widget.js"></script>
 * <script>
 *   ChatWidget.init({
 *     businessName: "Business Name",
 *     category: "plumber",
 *     phone: "+1-555-123-4567",
 *     colors: { primary: "#2563eb", secondary: "#1e40af" }
 *   });
 * </script>
 */

(function() {
  'use strict';

  // Default configuration
  const defaults = {
    businessName: 'Local Business',
    category: 'general',
    phone: '',
    colors: {
      primary: '#2563eb',
      secondary: '#1e40af',
      text: '#ffffff',
      background: '#ffffff'
    },
    position: 'bottom-right',
    greeting: 'Hi! How can we help you today?',
    quickReplies: ['Get a Quote', 'Pricing', 'Service Areas', 'Book Appointment']
  };

  // Category-specific conversation flows
  const conversationFlows = {
    plumber: {
      services: ['Emergency Repair', 'Drain Cleaning', 'Water Heater', 'Pipe Repair', 'Other'],
      urgency: ['Emergency - Now', 'Today', 'This Week', 'Just Planning'],
      followup: [
        "Thanks! What's the best phone number to reach you?",
        "Great! And your email address?",
        "What's your ZIP code?",
        "Perfect! A technician will contact you within 30 minutes."
      ]
    },
    electrician: {
      services: ['Electrical Repair', 'Panel Upgrade', 'Lighting', 'Wiring', 'EV Charger', 'Other'],
      urgency: ['Emergency - Now', 'Today', 'This Week', 'Just Planning'],
      followup: [
        "Thanks! What's the best phone number to reach you?",
        "Great! And your email address?",
        "What's your ZIP code?",
        "Perfect! An electrician will contact you within 1 hour."
      ]
    },
    hvac: {
      services: ['AC Repair', 'Heating Repair', 'Installation', 'Maintenance', 'Air Quality', 'Other'],
      urgency: ['Emergency - Now', 'Today', 'This Week', 'Just Planning'],
      followup: [
        "Thanks! What's the best phone number to reach you?",
        "Great! And your email address?",
        "What's your ZIP code?",
        "Perfect! A technician will contact you within 30 minutes."
      ]
    },
    dentist: {
      services: ['General Checkup', 'Teeth Whitening', 'Emergency', 'Cosmetic', 'Orthodontics', 'Other'],
      urgency: ['Emergency - Now', 'This Week', 'Next Week', 'Just Planning'],
      followup: [
        "Thanks! What's the best phone number to reach you?",
        "Great! And your email address?",
        "Do you have dental insurance?",
        "Perfect! Our office will call you to schedule within 24 hours."
      ]
    },
    'auto_repair': {
      services: ['Oil Change', 'Brake Repair', 'Engine Issue', 'Transmission', 'Inspection', 'Other'],
      urgency: ['Emergency - Now', 'Today', 'This Week', 'Just Planning'],
      followup: [
        "Thanks! What's the best phone number to reach you?",
        "Great! And your email address?",
        "What's your vehicle make/model/year?",
        "Perfect! We'll call you with an estimate within 1 hour."
      ]
    },
    'med_spa': {
      services: ['Botox', 'Fillers', 'Laser Treatment', 'Skin Rejuvenation', 'Consultation', 'Other'],
      urgency: ['Book Now', 'This Week', 'Next Week', 'Just Planning'],
      followup: [
        "Thanks! What's the best phone number to reach you?",
        "Great! And your email address?",
        "Have you had this treatment before?",
        "Perfect! Our consultant will call you within 24 hours."
      ]
    },
    'real_estate': {
      services: ['Buy a Home', 'Sell a Home', 'Property Management', 'Consultation', 'Other'],
      urgency: ['Ready Now', '1-3 Months', '3-6 Months', 'Just Looking'],
      followup: [
        "Thanks! What's the best phone number to reach you?",
        "Great! And your email address?",
        "What's your target price range?",
        "Perfect! An agent will contact you within 24 hours."
      ]
    },
    general: {
      services: ['Service Inquiry', 'Quote Request', 'Question', 'Other'],
      urgency: ['ASAP', 'This Week', 'Next Week', 'Just Planning'],
      followup: [
        "Thanks! What's the best phone number to reach you?",
        "Great! And your email address?",
        "What's your ZIP code?",
        "Perfect! We'll contact you within 24 hours."
      ]
    }
  };

  // State management
  let state = {
    isOpen: false,
    step: 0,
    userData: {
      name: '',
      phone: '',
      email: '',
      zip: '',
      service: '',
      urgency: '',
      additional: ''
    }
  };

  let config = { ...defaults };
  let flow = { ...conversationFlows.general };

  /**
   * Initialize the widget
   */
  function init(options = {}) {
    config = { ...defaults, ...options, colors: { ...defaults.colors, ...options.colors } };
    flow = conversationFlows[config.category] || conversationFlows.general;
    
    render();
    attachEvents();
  }

  /**
   * Render widget HTML
   */
  function render() {
    const widgetHTML = `
      <div id="chat-widget-container" style="position: fixed; bottom: 20px; right: 20px; z-index: 9999; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;">
        <!-- Chat Panel -->
        <div id="chat-panel" style="display: none; width: 350px; max-width: calc(100vw - 40px); height: 500px; max-height: calc(100vh - 40px); background: ${config.colors.background}; border-radius: 16px; box-shadow: 0 10px 40px rgba(0,0,0,0.15); flex-direction: column; overflow: hidden;">
          <!-- Header -->
          <div id="chat-header" style="background: ${config.colors.primary}; color: ${config.colors.text}; padding: 16px 20px; display: flex; justify-content: space-between; align-items: center;">
            <div>
              <h3 style="margin: 0; font-size: 16px; font-weight: 600;">${config.businessName}</h3>
              <p style="margin: 4px 0 0; font-size: 12px; opacity: 0.9;">We typically reply in minutes</p>
            </div>
            <button id="chat-close" style="background: none; border: none; color: inherit; cursor: pointer; padding: 4px; font-size: 20px;">&times;</button>
          </div>
          
          <!-- Messages Area -->
          <div id="chat-messages" style="flex: 1; overflow-y: auto; padding: 16px; background: #f9fafb;">
          </div>
          
          <!-- Input Area -->
          <div id="chat-input-container" style="padding: 12px 16px; border-top: 1px solid #e5e7eb; background: white;">
            <div id="quick-replies" style="display: flex; flex-wrap: wrap; gap: 8px; margin-bottom: 12px;"></div>
            <input type="text" id="chat-input" placeholder="Type your message..." style="width: 100%; padding: 12px; border: 1px solid #e5e7eb; border-radius: 8px; font-size: 14px; outline: none;" />
          </div>
        </div>
        
        <!-- Toggle Button -->
        <button id="chat-toggle" style="width: 60px; height: 60px; border-radius: 50%; background: ${config.colors.primary}; border: none; cursor: pointer; box-shadow: 0 4px 12px rgba(0,0,0,0.15); display: flex; align-items: center; justify-content: center; font-size: 24px; color: white; transition: transform 0.2s;">
          💬
        </button>
      </div>
    `;

    document.body.insertAdjacentHTML('beforeend', widgetHTML);
    injectStyles();
  }

  /**
   * Inject widget styles
   */
  function injectStyles() {
    const style = document.createElement('style');
    style.textContent = `
      #chat-widget-container * { box-sizing: border-box; }
      #chat-toggle:hover { transform: scale(1.05); }
      #chat-messages .message { margin-bottom: 12px; max-width: 85%; }
      #chat-messages .message.bot { background: white; padding: 12px 16px; border-radius: 12px 12px 12px 4px; box-shadow: 0 1px 2px rgba(0,0,0,0.1); }
      #chat-messages .message.user { background: ${config.colors.primary}; color: white; padding: 12px 16px; border-radius: 12px 12px 4px 12px; margin-left: auto; }
      .quick-reply-btn { background: ${config.colors.primary}; color: white; border: none; padding: 8px 16px; border-radius: 20px; cursor: pointer; font-size: 13px; transition: opacity 0.2s; }
      .quick-reply-btn:hover { opacity: 0.9; }
      .option-btn { background: white; color: ${config.colors.primary}; border: 2px solid ${config.colors.primary}; padding: 10px 16px; border-radius: 8px; cursor: pointer; font-size: 14px; margin: 4px; transition: all 0.2s; }
      .option-btn:hover { background: ${config.colors.primary}; color: white; }
      @media (max-width: 400px) {
        #chat-panel { width: 100% !important; height: 100% !important; max-width: none !important; max-height: none !important; bottom: 0 !important; right: 0 !important; border-radius: 0 !important; }
      }
    `;
    document.head.appendChild(style);
  }

  /**
   * Attach event listeners
   */
  function attachEvents() {
    document.getElementById('chat-toggle').addEventListener('click', toggleChat);
    document.getElementById('chat-close').addEventListener('click', toggleChat);
    document.getElementById('chat-input').addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleInput();
    });
  }

  /**
   * Toggle chat panel
   */
  function toggleChat() {
    state.isOpen = !state.isOpen;
    const panel = document.getElementById('chat-panel');
    const toggle = document.getElementById('chat-toggle');
    
    panel.style.display = state.isOpen ? 'flex' : 'none';
    toggle.style.display = state.isOpen ? 'none' : 'flex';
    
    if (state.isOpen && state.step === 0) {
      startConversation();
    }
  }

  /**
   * Add message to chat
   */
  function addMessage(text, isBot = true) {
    const messagesContainer = document.getElementById('chat-messages');
    const messageDiv = document.createElement('div');
    messageDiv.className = `message ${isBot ? 'bot' : 'user'}`;
    messageDiv.textContent = text;
    messagesContainer.appendChild(messageDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  /**
   * Add option buttons
   */
  function addOptions(options, callback) {
    const messagesContainer = document.getElementById('chat-messages');
    const optionsDiv = document.createElement('div');
    optionsDiv.style.cssText = 'display: flex; flex-wrap: wrap; gap: 8px; margin: 8px 0;';
    
    options.forEach(option => {
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.textContent = option;
      btn.onclick = () => {
        callback(option);
        optionsDiv.remove();
      };
      optionsDiv.appendChild(btn);
    });
    
    messagesContainer.appendChild(optionsDiv);
    messagesContainer.scrollTop = messagesContainer.scrollHeight;
  }

  /**
   * Start conversation
   */
  function startConversation() {
    state.step = 0;
    setTimeout(() => {
      addMessage(`👋 ${config.greeting}`);
      setTimeout(() => {
        addMessage('What service are you interested in?');
        addOptions(flow.services, (service) => {
          state.userData.service = service;
          addMessage(service, false);
          nextStep();
        });
      }, 500);
    }, 300);
  }

  /**
   * Handle next conversation step
   */
  function nextStep() {
    state.step++;
    
    const steps = [
      // Step 1: Urgency
      () => {
        addMessage('When do you need this service?');
        addOptions(flow.urgency, (urgency) => {
          state.userData.urgency = urgency;
          addMessage(urgency, false);
          nextStep();
        });
      },
      // Step 2-5: Contact info (from flow.followup)
      () => askQuestion(flow.followup[0], 'phone', (val) => state.userData.phone = val),
      () => askQuestion(flow.followup[1], 'email', (val) => state.userData.email = val),
      () => {
        if (flow.followup[2].includes('ZIP')) {
          askQuestion(flow.followup[2], 'zip', (val) => state.userData.zip = val);
        } else if (flow.followup[2].includes('insurance')) {
          askQuestion(flow.followup[2], 'insurance', (val) => state.userData.insurance = val);
        } else if (flow.followup[2].includes('vehicle')) {
          askQuestion(flow.followup[2], 'vehicle', (val) => state.userData.vehicle = val);
        } else if (flow.followup[2].includes('price')) {
          askQuestion(flow.followup[2], 'price_range', (val) => state.userData.price_range = val);
        } else {
          askQuestion(flow.followup[2], 'additional', (val) => state.userData.additional = val);
        }
      },
      // Final step
      () => {
        addMessage(flow.followup[flow.followup.length - 1]);
        setTimeout(() => {
          addMessage(`📞 Or call us now: ${config.phone}`);
          // Store lead data
          storeLead();
          console.log('💬 Chat Widget Lead Captured:', state.userData);
        }, 500);
      }
    ];
    
    if (steps[state.step - 1]) {
      setTimeout(steps[state.step - 1], 400);
    }
  }

  /**
   * Ask a question
   */
  function askQuestion(question, field, setter) {
    addMessage(question);
    const input = document.getElementById('chat-input');
    input.focus();
    input.onkeypress = (e) => {
      if (e.key === 'Enter' && input.value.trim()) {
        addMessage(input.value.trim(), false);
        setter(input.value.trim());
        input.value = '';
        input.onkeypress = null;
        nextStep();
      }
    };
  }

  /**
   * Handle manual input
   */
  function handleInput() {
    const input = document.getElementById('chat-input');
    const value = input.value.trim();
    if (!value) return;
    
    addMessage(value, false);
    input.value = '';
  }

  /**
   * Store lead data (demo mode - localStorage)
   */
  function storeLead() {
    const leads = JSON.parse(localStorage.getItem('chat_widget_leads') || '[]');
    leads.push({
      timestamp: new Date().toISOString(),
      business: config.businessName,
      category: config.category,
      ...state.userData
    });
    localStorage.setItem('chat_widget_leads', JSON.stringify(leads));
  }

  // Expose to global scope
  window.ChatWidget = { init };
})();
