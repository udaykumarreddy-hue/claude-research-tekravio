// Navigation Tabs
function switchTab(tabId) {
  document.querySelectorAll('.tab-content').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelectorAll('.nav-link').forEach(link => {
    link.classList.remove('active');
  });

  document.getElementById(`tab-${tabId}`).classList.add('active');
  document.getElementById(`nav-${tabId}`).classList.add('active');
}

// Slide Deck System
let currentSlide = 1;
const totalSlides = 10;

function initSlideDeck() {
  const indicatorsContainer = document.getElementById('slide-indicators');
  indicatorsContainer.innerHTML = '';
  
  for (let i = 1; i <= totalSlides; i++) {
    const indicator = document.createElement('div');
    indicator.className = `indicator ${i === 1 ? 'active' : ''}`;
    indicator.onclick = () => goToSlide(i);
    indicatorsContainer.appendChild(indicator);
  }
  updateDeckControls();
}

function changeSlide(direction) {
  let target = currentSlide + direction;
  if (target >= 1 && target <= totalSlides) {
    goToSlide(target);
  }
}

function goToSlide(slideNum) {
  const current = document.getElementById(`slide-${currentSlide}`);
  const target = document.getElementById(`slide-${slideNum}`);
  
  if (slideNum > currentSlide) {
    current.classList.add('prev');
  } else {
    current.classList.remove('prev');
  }
  
  current.classList.remove('active');
  target.classList.add('active');
  
  currentSlide = slideNum;
  
  // Update indicators
  const indicators = document.querySelectorAll('.indicator');
  indicators.forEach((ind, index) => {
    if (index === currentSlide - 1) {
      ind.classList.add('active');
    } else {
      ind.classList.remove('active');
    }
  });
  
  updateDeckControls();
}

function updateDeckControls() {
  const prevBtn = document.getElementById('btn-prev');
  const nextBtn = document.getElementById('btn-next');
  
  prevBtn.disabled = currentSlide === 1;
  nextBtn.disabled = currentSlide === totalSlides;
}

// Pricing Calculator System
let selectedCalcModel = 'haiku';

const pricingRates = {
  haiku: { input: 1.00, output: 5.00 },
  sonnet: { input: 3.00, output: 15.00 },
  opus: { input: 5.00, output: 25.00 }
};

function selectCalcModel(model) {
  selectedCalcModel = model;
  
  document.querySelectorAll('.model-radio-card').forEach(card => {
    card.classList.remove('active');
  });
  document.getElementById(`model-card-${model}`).classList.add('active');
  document.querySelector(`input[name="calc-model"][value="${model}"]`).checked = true;
  
  calculateCost();
}

function calculateCost() {
  const volume = parseInt(document.getElementById('input-volume').value, 10);
  const words = parseInt(document.getElementById('input-words').value, 10);
  const cachingEnabled = document.getElementById('toggle-caching').checked;
  
  // Update slider text labels
  document.getElementById('val-volume').innerText = volume.toLocaleString();
  document.getElementById('val-words').innerText = `${words.toLocaleString()} words`;
  
  // Token Estimation (1.33x words-to-tokens)
  const inputTokensPerDoc = Math.ceil(words * 1.33);
  const outputTokensPerDoc = Math.ceil(400 * 1.33); // assume standard 400 words response
  
  const totalInputTokens = inputTokensPerDoc * volume;
  const totalOutputTokens = outputTokensPerDoc * volume;
  
  const rates = pricingRates[selectedCalcModel];
  let inputCost = 0;
  
  if (cachingEnabled) {
    // Caching calculation: 80% hits at 10% cost, 20% misses at 100% cost
    const cachedTokens = totalInputTokens * 0.80;
    const freshTokens = totalInputTokens * 0.20;
    
    inputCost = (freshTokens * rates.input / 1000000) + (cachedTokens * (rates.input * 0.10) / 1000000);
  } else {
    inputCost = totalInputTokens * rates.input / 1000000;
  }
  
  const outputCost = totalOutputTokens * rates.output / 1000000;
  const totalCost = inputCost + outputCost;
  
  // Update DOM displays
  document.getElementById('cost-output').innerText = `$${totalCost.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  
  const inM = (totalInputTokens / 1000000).toFixed(2);
  const outM = (totalOutputTokens / 1000000).toFixed(2);
  document.getElementById('cost-breakdown').innerHTML = `
    Total tokens: ${inM}M Input, ${outM}M Output.<br>
    Model: Claude ${selectedCalcModel.charAt(0).toUpperCase() + selectedCalcModel.slice(1)} Pricing.<br>
    ${cachingEnabled ? 'Prompt Caching active (80% hit rate applied to inputs).' : 'Standard pay-as-you-go pricing.'}
  `;
}

// Playground & API Logic
function saveApiKey() {
  const key = document.getElementById('api-key-field').value.trim();
  sessionStorage.setItem('anthropic_api_key', key);
}

function loadApiKey() {
  const key = sessionStorage.getItem('anthropic_api_key');
  if (key) {
    document.getElementById('api-key-field').value = key;
  }
}

function toggleThinkingControl() {
  const model = document.getElementById('play-model').value;
  const thinkingToggleContainer = document.getElementById('thinking-toggle-container');
  const thinkingBudgetGroup = document.getElementById('thinking-budget-group');
  
  if (model === 'claude-haiku-4-5-20251001') {
    thinkingToggleContainer.style.display = 'none';
    thinkingBudgetGroup.style.display = 'none';
  } else {
    thinkingToggleContainer.style.display = 'flex';
    toggleThinkingBudgetSlider();
  }
}

function toggleThinkingBudgetSlider() {
  const active = document.getElementById('play-thinking').checked;
  const thinkingBudgetGroup = document.getElementById('thinking-budget-group');
  
  if (active && document.getElementById('play-model').value !== 'claude-haiku-4-5-20251001') {
    thinkingBudgetGroup.style.display = 'block';
  } else {
    thinkingBudgetGroup.style.display = 'none';
  }
}

function updateThinkingBudgetVal() {
  const val = document.getElementById('input-thinking-budget').value;
  document.getElementById('val-thinking-budget').innerText = parseInt(val, 10).toLocaleString();
}

const chatHistory = [];

function appendMessage(role, content, thinkingText = '') {
  const historyDiv = document.getElementById('chat-history');
  const msgDiv = document.createElement('div');
  msgDiv.className = `chat-msg ${role === 'user' ? 'user' : 'assistant'}`;
  
  const senderSpan = document.createElement('span');
  senderSpan.className = 'msg-sender';
  senderSpan.innerText = role === 'user' ? 'You' : 'Claude';
  
  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'msg-bubble';
  
  if (role === 'assistant') {
    if (thinkingText) {
      const thinkDiv = document.createElement('div');
      thinkDiv.className = 'thinking-block';
      thinkDiv.innerHTML = `<div class="thinking-header">💭 Reasoning Process</div><span class="think-content">${escapeHtml(thinkingText)}</span>`;
      bubbleDiv.appendChild(thinkDiv);
    }
    
    const textSpan = document.createElement('span');
    textSpan.className = 'message-text-content';
    textSpan.innerHTML = formatMarkdown(content);
    bubbleDiv.appendChild(textSpan);
  } else {
    bubbleDiv.innerText = content;
  }
  
  msgDiv.appendChild(senderSpan);
  msgDiv.appendChild(bubbleDiv);
  historyDiv.appendChild(msgDiv);
  historyDiv.scrollTop = historyDiv.scrollHeight;
}

function handleChatKey(event) {
  if (event.key === 'Enter' && !event.shiftKey) {
    event.preventDefault();
    sendChatMessage();
  }
}

async function sendChatMessage() {
  const inputEl = document.getElementById('chat-input');
  const prompt = inputEl.value.trim();
  if (!prompt) return;

  const apiKey = sessionStorage.getItem('anthropic_api_key') || document.getElementById('api-key-field').value.trim();
  if (!apiKey) {
    alert('Please enter your Anthropic API Key in the sidebar first.');
    return;
  }
  
  inputEl.value = '';
  appendMessage('user', prompt);
  chatHistory.push({ role: 'user', content: prompt });
  
  // Create Assistant Message Placeholder
  const historyDiv = document.getElementById('chat-history');
  const msgDiv = document.createElement('div');
  msgDiv.className = 'chat-msg assistant';
  
  const senderSpan = document.createElement('span');
  senderSpan.className = 'msg-sender';
  senderSpan.innerText = 'Claude';
  
  const bubbleDiv = document.createElement('div');
  bubbleDiv.className = 'msg-bubble';
  
  msgDiv.appendChild(senderSpan);
  msgDiv.appendChild(bubbleDiv);
  historyDiv.appendChild(msgDiv);
  
  let thinkingBlock = null;
  let textSpan = null;
  let rawThinking = '';
  let rawText = '';
  
  try {
    const model = document.getElementById('play-model').value;
    const system = document.getElementById('play-system').value.trim();
    const useThinking = document.getElementById('play-thinking').checked;
    const thinkingBudget = document.getElementById('input-thinking-budget').value;
    
    const response = await fetch('/api/chat', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        apiKey,
        model,
        messages: chatHistory,
        system,
        useThinking,
        thinkingBudget
      })
    });
    
    if (!response.ok) {
      const errData = await response.json();
      throw new Error(errData.error || 'Server error.');
    }
    
    const reader = response.body.getReader();
    const decoder = new TextDecoder();
    let partialLine = '';
    
    while (true) {
      const { done, value } = await reader.read();
      if (done) break;
      
      const chunk = decoder.decode(value, { stream: true });
      const lines = (partialLine + chunk).split('\n');
      partialLine = lines.pop();
      
      for (const line of lines) {
        if (!line.trim()) continue;
        try {
          const parsed = JSON.parse(line);
          
          if (parsed.type === 'thinking_start') {
            thinkingBlock = document.createElement('div');
            thinkingBlock.className = 'thinking-block';
            thinkingBlock.innerHTML = '<div class="thinking-header">💭 Reasoning Process</div><span class="think-content"></span>';
            bubbleDiv.appendChild(thinkingBlock);
          } else if (parsed.type === 'thinking') {
            rawThinking += parsed.text;
            if (thinkingBlock) {
              thinkingBlock.querySelector('.think-content').innerText = rawThinking;
            }
          } else if (parsed.type === 'text') {
            if (!textSpan) {
              textSpan = document.createElement('span');
              textSpan.className = 'message-text-content';
              bubbleDiv.appendChild(textSpan);
            }
            rawText += parsed.text;
            textSpan.innerHTML = formatMarkdown(rawText);
          }
          historyDiv.scrollTop = historyDiv.scrollHeight;
        } catch (e) {
          // ignore line parses that are incomplete
        }
      }
    }
    
    chatHistory.push({ role: 'assistant', content: rawText });
  } catch (error) {
    console.error(error);
    bubbleDiv.innerHTML = `<span style="color: var(--danger)">Error: ${error.message}</span>`;
  }
}

// Utility Helpers
function escapeHtml(text) {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#039;');
}

function formatMarkdown(text) {
  let html = escapeHtml(text);
  
  // Bold
  html = html.replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>');
  
  // Inline code
  html = html.replace(/`(.*?)`/g, '<code style="background: rgba(255,255,255,0.1); padding: 0.1rem 0.3rem; border-radius: 4px; font-family: monospace; font-size: 0.9em;">$1</code>');
  
  // Fenced Code Block
  html = html.replace(/```(.*?)\n([\s\S]*?)```/g, '<pre style="background: rgba(0,0,0,0.4); border: 1px solid rgba(255,255,255,0.08); padding: 1rem; border-radius: 8px; font-family: monospace; overflow-x: auto; margin: 0.75rem 0; font-size: 0.9em;"><code style="color: #cbd5e1">$2</code></pre>');
  
  // Newlines
  html = html.replace(/\n/g, '<br>');
  
  return html;
}

// Initialization on Load
window.onload = () => {
  initSlideDeck();
  loadApiKey();
  calculateCost();
  toggleThinkingControl();
};
