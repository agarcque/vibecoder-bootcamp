// App state
const state = {
  messages: [],
  currentCategory: 'all',
  currentTab: 'chat',
};

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
  loadFromLocalStorage();
  renderMessages();
  renderPrompts();
  renderActions();
  renderChecklist();
  renderQuickPrompts();
  attachEventListeners();
});

// Event listeners
function attachEventListeners() {
  // Chat
  document.getElementById('send-btn').addEventListener('click', sendMessage);
  document.getElementById('clear-btn').addEventListener('click', clearChat);
  document.getElementById('question-input').addEventListener('keypress', (e) => {
    if (e.key === 'Enter') sendMessage();
  });

  // Category buttons
  document.querySelectorAll('.category-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.category-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const category = btn.dataset.category;
      filterByCategory(category);
    });
  });

  // Tab navigation
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      switchTab(btn.dataset.tab);
    });
  });

  // Prompt filter
  document.getElementById('prompt-filter').addEventListener('input', (e) => {
    filterPrompts(e.target.value.toLowerCase());
  });
}

// Chat functions
function sendMessage() {
  const input = document.getElementById('question-input');
  const question = input.value.trim();

  if (!question) return;

  submitQuestion(question);
  input.value = '';
}

function submitQuestion(question) {
  if (!question) return;

  state.messages.push({ role: 'user', content: question });
  renderMessages();

  const answer = searchKnowledge(question);

  state.messages.push({ role: 'bot', content: answer });
  renderMessages();
  saveToLocalStorage();

  setTimeout(() => {
    const messages = document.getElementById('messages');
    messages.scrollTop = messages.scrollHeight;
  }, 100);
}

function clearChat() {
  if (confirm('¿Limpiar toda la conversación?')) {
    state.messages = [];
    renderMessages();
    saveToLocalStorage();
  }
}

// Render a single chat message
function renderChatMessage(role, content) {
  const messagesDiv = document.getElementById('messages');
  const msgEl = document.createElement('div');
  msgEl.className = `message ${role}`;
  if (role === 'user') {
    msgEl.textContent = content;
  } else {
    msgEl.innerHTML = content;
  }
  messagesDiv.appendChild(msgEl);

  // Attach copy listeners to inline copy buttons
  msgEl.querySelectorAll('.inline-copy-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const promptText = btn.dataset.prompt;
      const feedback = document.createElement('span');
      feedback.style.marginLeft = '8px';
      feedback.style.color = 'var(--color-accent)';
      feedback.style.fontSize = '12px';
      feedback.textContent = '✓ Copiado';
      btn.parentElement.appendChild(feedback);
      copyToClipboard(promptText, feedback);
    });
  });
}

// Render all messages
function renderMessages() {
  const messagesDiv = document.getElementById('messages');
  messagesDiv.innerHTML = '';

  if (state.messages.length === 0) {
    renderChatMessage('bot', `
      <strong>Listo para consultar el bootcamp.</strong>
      <br><br>
      Escribe una pregunta como "¿cómo empiezo mi proyecto?", "¿qué hago después del prototipo?" o "¿cómo despliego mi app?".
    `);
  } else {
    state.messages.forEach(msg => {
      renderChatMessage(msg.role, msg.content);
    });
  }

  // Scroll to bottom
  setTimeout(() => {
    messagesDiv.scrollTop = messagesDiv.scrollHeight;
  }, 0);
}

// Knowledge search engine
function searchKnowledge(query) {
  const normalizedQuery = normalizeText(query);
  const words = normalizedQuery.split(' ');

  // Find matching topic
  let bestMatch = null;
  let bestScore = 0;

  Object.entries(knowledge.topics).forEach(([key, topic]) => {
    let score = 0;

    // Check keywords
    topic.keywords.forEach(keyword => {
      words.forEach(word => {
        if (word.length > 2 && keyword.includes(word)) {
          score += 2;
        }
        if (word.length > 2 && word.includes(keyword)) {
          score += 1;
        }
      });
    });

    if (score > bestScore) {
      bestScore = score;
      bestMatch = { key, topic };
    }
  });

  // Build response
  let response = '';

  if (bestMatch) {
    // Get related prompt
    const relatedPrompt = getRelatedPrompt(bestMatch.topic.relatedPromptKey);
    const promptSection = relatedPrompt ? `
      <br><br>
      <strong>💡 Prompt relacionado:</strong>
      <br><div style="background: var(--color-border); padding: 10px; border-radius: 4px; margin: 10px 0; font-size: 13px; line-height: 1.5;">
      <div style="margin-bottom: 8px; white-space: pre-wrap;">${relatedPrompt.text}</div>
      <button class="inline-copy-btn" data-prompt="${escapeHtml(relatedPrompt.text)}" style="background: var(--color-accent); color: white; border: none; padding: 6px 12px; border-radius: 4px; cursor: pointer; font-size: 12px; font-weight: 500;">📋 Copiar</button>
      </div>
    ` : `
      <br><br>
      <em>💡 Siguiente paso: Consulta la sección "Prompts" para más recursos.</em>
    `;

    response = `
      <strong>${bestMatch.topic.title}</strong>
      <br><br>
      ${bestMatch.topic.content.trim()}
      ${promptSection}
    `;
  } else {
    // Default fallback response
    response = `
      <strong>Guía general del método Vibe Coder:</strong>
      <br><br>
      1. <strong>Define idea</strong> — Concreta, usuario real, problema específico.
      <br><br>
      2. <strong>Reduce alcance</strong> — ¿Qué sería útil en una sola pantalla?
      <br><br>
      3. <strong>Crea prototipo</strong> — Con mock data, sin APIs aún.
      <br><br>
      4. <strong>Publica URL</strong> — Desplegar en un servicio de hosting público.
      <br><br>
      5. <strong>Pasa a datos reales</strong> — Reemplaza mock data con APIs/BDs.
      <br><br>
      6. <strong>Valida cada incremento</strong> — Verifica que nada se rompe.
      <br><br>
      📖 Si tu pregunta es sobre un tema específico (prototipo, deploy, agentes, etc.), intenta usar esas palabras.
    `;
  }

  return response;
}

// Get related prompt by key
function getRelatedPrompt(promptKey) {
  if (!promptKey) return null;
  return knowledge.prompts.find(p => p.key === promptKey) || null;
}

function normalizeText(text) {
  return text.toLowerCase()
    .replace(/[áàäâ]/g, 'a')
    .replace(/[éèëê]/g, 'e')
    .replace(/[íìïî]/g, 'i')
    .replace(/[óòöô]/g, 'o')
    .replace(/[úùüû]/g, 'u')
    .replace(/[ñ]/g, 'n')
    .replace(/[,;?!]/g, ' ')
    .trim();
}

// Render prompt cards with optional filter
function renderPromptCards(filter = null) {
  const grid = document.getElementById('prompts-grid');
  grid.innerHTML = '';

  let filteredPrompts;
  if (filter) {
    const filterLower = normalizeText(filter);
    filteredPrompts = knowledge.prompts.filter(p =>
      normalizeText(p.title).includes(filterLower) ||
      normalizeText(p.category).includes(filterLower) ||
      normalizeText(p.text).includes(filterLower)
    );
  } else {
    filteredPrompts = state.currentCategory === 'all'
      ? knowledge.prompts
      : knowledge.prompts.filter(p => p.category === state.currentCategory);
  }

  filteredPrompts.forEach(prompt => {
    const card = createPromptCard(prompt);
    grid.appendChild(card);
  });
}

// Legacy wrapper for compatibility
function renderPrompts() {
  renderPromptCards();
}

// Actions rendering
function renderActions() {
  const grid = document.getElementById('actions-grid');
  if (!grid) return;

  grid.innerHTML = '';

  knowledge.actions.forEach(action => {
    const card = document.createElement('div');
    card.className = 'action-card';
    const stepsText = action.steps.join('\n');

    card.innerHTML = `
      <div class="action-card-header">
        <span class="action-icon">${action.icon}</span>
        <h3>${action.title}</h3>
        <span class="action-category">${action.category}</span>
      </div>
      <div class="action-steps">
        ${action.steps.map(step => `<div class="action-step">${step}</div>`).join('')}
      </div>
      <div class="action-actions">
        <button class="copy-btn">📋 Copiar pasos</button>
        <span class="copy-feedback"></span>
      </div>
    `;

    const copyBtn = card.querySelector('.copy-btn');
    const feedback = card.querySelector('.copy-feedback');
    copyBtn.addEventListener('click', () => {
      copyToClipboard(stepsText, feedback);
    });

    grid.appendChild(card);
  });
}

// Filter prompts by category
function filterByCategory(category) {
  state.currentCategory = category;
  renderPromptCards();
}

function createPromptCard(prompt) {
  const card = document.createElement('div');
  card.className = 'prompt-card';

  card.innerHTML = `
    <div class="prompt-card-header">
      <span class="prompt-icon">${prompt.icon}</span>
      <h3>${prompt.title}</h3>
      <span class="prompt-category">${prompt.category}</span>
    </div>
    <div class="prompt-text">${prompt.text}</div>
    <div class="prompt-actions">
      <button class="copy-btn">
        📋 Copiar
      </button>
      <span class="copy-feedback"></span>
    </div>
  `;

  // Add event listener to copy button
  const copyBtn = card.querySelector('.copy-btn');
  const feedback = card.querySelector('.copy-feedback');
  copyBtn.addEventListener('click', () => {
    copyToClipboard(prompt.text, feedback);
  });

  return card;
}

function filterPrompts(filterText) {
  const cards = document.querySelectorAll('.prompt-card');
  const lowerFilter = normalizeText(filterText);

  cards.forEach(card => {
    const title = normalizeText(card.querySelector('h3').textContent);
    const category = normalizeText(card.querySelector('.prompt-category').textContent);
    const text = normalizeText(card.querySelector('.prompt-text').textContent);

    const matches = title.includes(lowerFilter) ||
                    category.includes(lowerFilter) ||
                    text.includes(lowerFilter);

    card.style.display = matches ? 'flex' : 'none';
  });
}

function copyToClipboard(text, feedbackElement) {
  // Decode HTML entities
  const textarea = document.createElement('textarea');
  textarea.innerHTML = text;
  const plainText = textarea.value;

  const showFeedback = () => {
    if (feedbackElement) {
      feedbackElement.textContent = '✓ Copiado';
      feedbackElement.classList.add('show');

      setTimeout(() => {
        feedbackElement.classList.remove('show');
      }, 2000);
    }
  };

  if (navigator.clipboard && window.isSecureContext) {
    navigator.clipboard.writeText(plainText).then(showFeedback).catch(() => {
      alert('Error al copiar. Intenta seleccionar y copiar manualmente.');
    });
    return;
  }

  textarea.value = plainText;
  textarea.style.position = 'fixed';
  textarea.style.left = '-9999px';
  document.body.appendChild(textarea);
  textarea.select();

  try {
    document.execCommand('copy');
    showFeedback();
  } catch (error) {
    alert('Error al copiar. Intenta seleccionar y copiar manualmente.');
  } finally {
    textarea.remove();
  }
}

function escapeHtml(text) {
  const map = {
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#039;'
  };
  return text.replace(/[&<>"']/g, m => map[m]);
}

// Checklist rendering
function renderChecklist() {
  const container = document.getElementById('checklist-content');
  container.innerHTML = '';

  knowledge.checklist.items.forEach((item, idx) => {
    const itemEl = document.createElement('div');
    itemEl.className = 'checklist-item';
    itemEl.innerHTML = `
      <input type="checkbox" id="check-${idx}" data-key="${item.key}">
      <label for="check-${idx}">${item.check}</label>
    `;
    container.appendChild(itemEl);
  });

  // Load saved checklist state
  const savedChecks = JSON.parse(localStorage.getItem('checklist') || '{}');
  document.querySelectorAll('.checklist-item input').forEach(input => {
    if (savedChecks[input.dataset.key]) {
      input.checked = true;
    }
    input.addEventListener('change', saveChecklist);
  });
}

function saveChecklist() {
  const checks = {};
  document.querySelectorAll('.checklist-item input').forEach(input => {
    if (input.checked) {
      checks[input.dataset.key] = true;
    }
  });
  localStorage.setItem('checklist', JSON.stringify(checks));
}

// Quick prompts (sidebar)
function renderQuickPrompts() {
  const container = document.getElementById('quick-prompts');
  if (!container) return;

  container.innerHTML = '';

  // Show first 5 prompts
  knowledge.prompts.slice(0, 5).forEach(prompt => {
    const item = document.createElement('div');
    item.className = 'quick-prompt';
    item.innerHTML = `
      <span class="quick-prompt-icon">${prompt.icon}</span>
      <strong>${prompt.title}</strong>
    `;
    item.addEventListener('click', () => {
      switchTab('chat');
      submitQuestion(prompt.title);
    });
    container.appendChild(item);
  });
}

// Tab switching
function switchTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.remove('active');
    if (btn.dataset.tab === tabName) {
      btn.classList.add('active');
    }
  });

  // Update tab contents
  document.querySelectorAll('.tab-content').forEach(content => {
    content.classList.remove('active');
  });

  const tabEl = document.getElementById(`${tabName}-tab`);
  if (tabEl) {
    tabEl.classList.add('active');
  }

  state.currentTab = tabName;
}

// LocalStorage
function saveToLocalStorage() {
  localStorage.setItem('chatMessages', JSON.stringify(state.messages));
}

function loadFromLocalStorage() {
  const saved = localStorage.getItem('chatMessages');
  if (saved) {
    try {
      const messages = JSON.parse(saved);
      state.messages = Array.isArray(messages) ? messages : [];
    } catch (error) {
      localStorage.removeItem('chatMessages');
      state.messages = [];
    }
  }
}

// Utility functions
function getTopicByKey(key) {
  return knowledge.topics[key];
}

// Keyboard shortcuts (future enhancement)
document.addEventListener('keydown', (e) => {
  // Ctrl+K to focus search
  if (e.ctrlKey && e.key === 'k') {
    e.preventDefault();
    document.getElementById('question-input').focus();
  }
});
