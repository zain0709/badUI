// ===== CURSOR FOLLOWER =====
const follower = document.getElementById('cursor-follower');
if (follower) {
  document.addEventListener('mousemove', (e) => {
    follower.style.left = e.clientX + 'px';
    follower.style.top  = e.clientY + 'px';
  });
}

// ===== SUBMIT BUTTON THAT RUNS AWAY =====
function moveButton(btn) {
  const maxX = window.innerWidth  - 150;
  const maxY = window.innerHeight - 60;
  btn.style.position = 'fixed';
  btn.style.left = (Math.random() * maxX) + 'px';
  btn.style.top  = (Math.random() * maxY) + 'px';
  btn.style.zIndex = 9999;
  btn.style.transition = 'left 0.12s, top 0.12s';
}

// ===== POPUP THAT KEEPS COMING BACK =====
function showPopup() {
  document.getElementById('popup').classList.add('show');
}
function dismissPopup() {
  document.getElementById('popup').classList.remove('show');
  setTimeout(showPopup, 3000);
}
setTimeout(showPopup, 2000);

// ===== FAKE PROGRESS BAR =====
const progressBar   = document.getElementById('progress-bar');
const progressLabel = document.getElementById('progress-label');
if (progressBar) {
  const steps = [
    [10,  "Contacting server..."],
    [23,  "Server is sleeping, waking it up..."],
    [31,  "Negotiating with the server..."],
    [45,  "Server demands snacks. Sending virtual cookies..."],
    [60,  "Almost there! (lie)"],
    [72,  "Reticulating splines..."],
    [80,  "Just kidding, starting over..."],
    [5,   "Step 1 of 847..."],
    [88,  "SO close now..."],
    [99,  "Finishing touches..."],
    [99,  "Still finishing..."],
    [99,  "This might take a while..."],
    [40,  "Had to roll back. Don't worry about it."],
  ];
  let stepIndex = 0;
  function advanceProgress() {
    if (stepIndex < steps.length) {
      const [pct, label] = steps[stepIndex++];
      progressBar.style.width = pct + '%';
      progressLabel.textContent = label;
      setTimeout(advanceProgress, 1800 + Math.random() * 1200);
    } else {
      progressLabel.textContent = "Error 500. Please try again. (We're so sorry.)";
      progressBar.style.background = 'red';
      progressBar.style.width = '100%';
    }
  }
  setTimeout(advanceProgress, 1000);
}

// ===== ABOUT BUTTON =====
const aboutBtn = document.getElementById('about-btn');
if (aboutBtn) {
  aboutBtn.addEventListener('click', () => {
    alert("This website was lovingly hand-crafted by someone who had the power to make something beautiful and chose not to.");
  });
}

// ===== SECRET BUTTON =====
let secretCount = 0;
const secretMessages = [
  "I said don't click this.",
  "Why are you like this?",
  "Okay you asked for it.",
  "Last warning.",
  "...",
  "Fine.",
];
const secretBtn = document.getElementById('secret-btn');
if (secretBtn) {
  secretBtn.addEventListener('click', function() {
    if (secretCount < secretMessages.length) {
      alert(secretMessages[secretCount++]);
    } else {
      document.body.style.transform = document.body.style.transform === 'rotate(180deg)'
        ? '' : 'rotate(180deg)';
    }
  });
}

// ===== RANDOM TITLE FONT SIZE =====
const titleEl = document.getElementById('title');
if (titleEl) {
  setInterval(() => {
    titleEl.style.fontSize = (3 + Math.random() * 5) + 'em';
  }, 800);
}

// ===== RANDOM ALERTS =====
const randomFacts = [
  "Fun fact: You blinked while reading this.",
  "Your IP address is... just kidding. Or are we?",
  "This alert was scheduled for 1998 and just arrived.",
  "Did you know: this website has won 0 awards?",
  "Error: Everything is fine.",
  "We've noticed you've been on this page for a while. Are you okay?",
  "Reminder: You were supposed to do something today. Not this.",
];
let factIndex = 0;
function randomAlert() {
  if (factIndex < randomFacts.length) {
    alert(randomFacts[factIndex++]);
  }
  setTimeout(randomAlert, 15000 + Math.random() * 20000);
}
setTimeout(randomAlert, 8000);

// ===== INVISIBLE TEXT REVEAL ON HOVER =====
const invisibleText = document.querySelector('.invisible-text');
if (invisibleText) {
  invisibleText.addEventListener('mouseenter', function() {
    this.style.color = 'lime';
    this.style.background = 'black';
  });
  invisibleText.addEventListener('mouseleave', function() {
    this.style.color = '#222';
    this.style.background = '';
  });
}

// ===== WINNER OVERLAY — close button runs away =====
function moveWinnerClose(btn) {
  const box = document.getElementById('winner-box');
  const bx = box.getBoundingClientRect();
  const maxX = bx.width  - 40;
  const maxY = bx.height - 40;
  btn.style.position = 'absolute';
  btn.style.left = (Math.random() * maxX) + 'px';
  btn.style.top  = (Math.random() * maxY) + 'px';
}
// Show winner overlay on load, dismiss after clicking claim (handled inline)
// User can never close it — close btn runs away

// ===== LIVE VIEWER COUNT =====
function updateViewerCount() {
  const delta = Math.floor(Math.random() * 40) - 15;
  let current = parseInt((document.getElementById('viewer-count')?.textContent || '47291').replace(/,/g, ''));
  current = Math.max(100, current + delta);
  const formatted = current.toLocaleString();
  const el1 = document.getElementById('viewer-count');
  const el2 = document.getElementById('viewer-count2');
  if (el1) el1.textContent = formatted;
  if (el2) el2.textContent = formatted;
}
setInterval(updateViewerCount, 2000);

// ===== CAPTCHA SHUFFLE =====
const captchaEmojis = ['🐱','🚦','🌮','🦆','🏠','🚗','🌵','🧃','🎈','🍕','🐸','🚦'];
function shuffleCaptcha() {
  const cells = document.querySelectorAll('.captcha-cell');
  if (!cells.length) return;
  cells.forEach(cell => {
    cell.classList.remove('selected');
    cell.textContent = captchaEmojis[Math.floor(Math.random() * captchaEmojis.length)];
  });
}
setInterval(shuffleCaptcha, 5000);

function verifyCaptcha() {
  const section = document.getElementById('captcha-section');
  if (!section) return;
  section.innerHTML = '<h2>WRONG. YOU ARE A ROBOT.</h2><p>Please try again in 47 minutes.</p><p style="font-size:0.8em;color:#888;">(The images changed while you were selecting. That\'s on you.)</p>';
}

// ===== BACKWARDS LOGIN =====
function loginAttempt() {
  const user = document.getElementById('login-user');
  const pass = document.getElementById('login-pass');
  if (!user || !pass) return;
  if (user.value === 'admin' && pass.value === 'password') {
    alert("Incorrect. Please try again.\n\n(Hint: that was correct. We just don't want to let you in.)");
  } else {
    alert("Incorrect username or password.\n\nFor security, your account has been locked for 47 years.");
  }
}

// ===== SHOP / CART =====
let cartCount = 0;
let cartTotal = 0;

function addToCart(name, price) {
  cartCount++;
  cartTotal += price;
  document.getElementById('cart-count').textContent = cartCount;
  document.getElementById('cart-total').textContent = cartTotal.toFixed(2);
  console.log('Added to cart:', name); // very important log
}

// Auto-add random items every 25 seconds
const autoItems = [
  ['Extended Warranty (for something you didn\'t buy)', 199.99],
  ['Ambient Bandwidth Package', 49.99],
  ['Premium Cursor (invisible)', 29.99],
  ['Website Visit Fee', 5.00],
  ['Breathing Surcharge', 12.00],
];
function autoAddItem() {
  const [name, price] = autoItems[Math.floor(Math.random() * autoItems.length)];
  addToCart(name, price);
  // brief flash on cart status
  const status = document.getElementById('cart-status');
  if (status) {
    status.style.color = 'lime';
    setTimeout(() => { status.style.color = ''; }, 800);
  }
}
setInterval(autoAddItem, 25000);

// ===== STAR RATING — stars hide on hover =====
document.querySelectorAll('.star').forEach((star, i) => {
  star.addEventListener('mouseenter', function() {
    this.style.visibility = 'hidden';
    const msg = document.getElementById('star-msg');
    const msgs = [
      "That star is camera shy.",
      "Come back, star!",
      "Stars: 0. Rating: impossible.",
      "Nice try.",
      "You scared the last one away."
    ];
    if (msg) msg.textContent = msgs[Math.min(i, msgs.length - 1)];
    setTimeout(() => { this.style.visibility = 'visible'; }, 2000 + Math.random() * 2000);
  });
});

// ===== FAKE REVIEWS (static, nothing to script) =====

// ===== COUNTDOWN — resets and grows =====
let cdSeconds = 23 * 3600 + 59 * 60 + 59;
let cdMultiplier = 1;
function updateCountdown() {
  cdSeconds--;
  if (cdSeconds < 0) {
    cdMultiplier++;
    cdSeconds = 24 * 3600 * cdMultiplier; // reset to bigger each time
    alert('SALE EXTENDED!\n\nBecause we love you and definitely not because nothing was bought.');
  }
  const h = Math.floor(cdSeconds / 3600);
  const m = Math.floor((cdSeconds % 3600) / 60);
  const s = cdSeconds % 60;
  const fh = document.getElementById('cd-h');
  const fm = document.getElementById('cd-m');
  const fs = document.getElementById('cd-s');
  if (fh) fh.textContent = String(h).padStart(2, '0');
  if (fm) fm.textContent = String(m).padStart(2, '0');
  if (fs) fs.textContent = String(s).padStart(2, '0');
}
setInterval(updateCountdown, 1000);

// ===== DROPDOWN ALWAYS SELECTS POTATO =====
function forcePotato(sel) {
  setTimeout(() => {
    sel.value = 'potato';
    const msg = document.getElementById('pref-msg');
    if (msg) msg.innerHTML = 'You selected: <strong style="color:lime;">Potato</strong>. We knew you\'d come around.';
  }, 300);
}

// ===== TOS CHECKBOX UNCHECKS ON SCROLL =====
window.addEventListener('scroll', () => {
  const check = document.getElementById('tos-read-check');
  if (check && check.checked) {
    check.checked = false;
  }
});

// ===== DARK MODE (makes it worse) =====
let darkMode = false;
function toggleDarkMode() {
  darkMode = !darkMode;
  if (darkMode) {
    document.body.style.backgroundColor = '#ffffff';
    document.body.style.backgroundImage = 'none';
    document.body.style.color = '#ffffff'; // white text on white bg
    alert('Dark mode enabled.\n\n(It\'s the same.)');
  } else {
    document.body.style.backgroundColor = '';
    document.body.style.backgroundImage = '';
    document.body.style.color = '';
  }
}

// ===== ACCESSIBILITY FONT SIZE =====
let fontStep = 0;
const fontSizes = ['1em', '3em', '0.4em', '8em', '0.1em', '2em'];
function accessibilityFontSize() {
  fontStep = (fontStep + 1) % fontSizes.length;
  document.body.style.fontSize = fontSizes[fontStep];
  if (fontStep === 3) alert('Accessibility mode: MAXIMUM.\n\nYou\'re welcome.');
  if (fontStep === 4) alert('Accessibility mode: MINIMUM.\n\nSorry.');
}

// ===== TRANSLATE =====
const translateMap = {
  'e': '3', 'a': '@', 'o': '0', 'i': '1', 's': '$', 't': '7', 'l': '1'
};
let translated = false;
function translatePage() {
  if (translated) return;
  translated = true;
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    node.textContent = node.textContent.split('').map(c =>
      translateMap[c.toLowerCase()] || c
    ).join('');
  });
  alert('P@g3 7r@n$1@73d $ucc3$$fu11y.');
}

// ===== SEARCH =====
const searchResults = [
  "Why does my cat stare at walls?",
  "Free bucket delivery near me",
  "Is potato a vegetable or a lifestyle?",
  "How to un-subscribe from 47 newsletters",
  "Error 404: results not found for your query but found for this one instead",
  "Best websites 2003 (ranked)",
  "ambient bandwidth explained",
  "can websites hear you",
  "my cursor is following me",
  "how to exit a website that won't let you leave",
];
function doSearch() {
  const input = document.getElementById('search-input');
  const resultsDiv = document.getElementById('search-results');
  if (!input || !resultsDiv) return;
  const query = input.value || '...';
  const shuffled = [...searchResults].sort(() => Math.random() - 0.5).slice(0, 4);
  resultsDiv.innerHTML = `
    <p style="color:#888; font-size:0.85em;">About 847,000,000 results for "<em>${query}</em>" (0.003 seconds) — showing results for something else:</p>
    <ul style="color:lime; font-size:0.9em;">
      ${shuffled.map(r => `<li style="margin:6px 0;"><a href="#" onclick="return false;" style="color:cyan;">${r}</a></li>`).join('')}
    </ul>
    <p style="font-size:0.7em; color:#666;">Did you mean: <a href="#" onclick="doSearch(); return false;" style="color:#888;">potato</a>?</p>
  `;
}

// ===== LIVE CHAT =====
const botReplies = [
  "Thanks for reaching out! Have you tried turning it off and on again?",
  "Your query is very important to us. Please hold.",
  "I'm connecting you to a specialist... (specialist is a golden retriever)",
  "Can you describe the issue in more detail? Also, what's your blood type?",
  "I understand your frustration. Here is a link: [LINK REMOVED]",
  "That is outside my area of expertise. My area of expertise is saying this.",
  "Your estimated wait time is 4–6 business decades.",
  "I have escalated your issue to our senior team of raccoons.",
  "Have you tried clearing your cart? (We will just refill it.)",
  "Error: I have forgotten what we were talking about.",
  "Great news! Your issue has been resolved. (It has not been resolved.)",
  "Is there anything else I can not help you with today?",
];
let botIndex = 0;
let chatOpen = false;
let chatGreeted = false;

function toggleChat() {
  chatOpen = !chatOpen;
  const body = document.getElementById('chat-body');
  if (body) body.classList.toggle('chat-hidden', !chatOpen);
  if (chatOpen && !chatGreeted) {
    chatGreeted = true;
    addChatMessage('bot', 'Hello! Welcome to Live Support. We are definitely real humans. How can I not help you today?');
  }
}

function addChatMessage(who, text) {
  const messages = document.getElementById('chat-messages');
  if (!messages) return;
  const div = document.createElement('div');
  div.className = 'chat-msg chat-' + who;
  div.textContent = text;
  messages.appendChild(div);
  messages.scrollTop = messages.scrollHeight;
}

function sendChat() {
  const input = document.getElementById('chat-input');
  if (!input || !input.value.trim()) return;
  addChatMessage('user', input.value.trim());
  input.value = '';
  setTimeout(() => {
    addChatMessage('bot', botReplies[botIndex % botReplies.length]);
    botIndex++;
  }, 800 + Math.random() * 1000);
}
