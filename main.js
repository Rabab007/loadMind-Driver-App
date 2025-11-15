// LoadMind Driver App - Shared JavaScript

// Initialize app when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initStatusIndicator();
  initBottomNav();
  initNotificationsBadge();
  initChat();
  initFormSubmissions();
});

// Status Indicator Toggle
function initStatusIndicator() {
  const statusDot = document.querySelector('.status-dot');
  const statusText = document.querySelector('.status-text');
  
  if (statusDot && statusText) {
    let isOnline = true;
    
    statusDot.parentElement.addEventListener('click', function() {
      isOnline = !isOnline;
      if (isOnline) {
        statusDot.classList.remove('offline');
        statusText.textContent = 'متصل';
      } else {
        statusDot.classList.add('offline');
        statusText.textContent = 'غير متصل';
      }
    });
  }
}

// Bottom Navigation Active State
function initBottomNav() {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';
  const navItems = document.querySelectorAll('.nav-item');
  
  navItems.forEach(item => {
    const href = item.getAttribute('href');
    if (href && currentPage === href) {
      item.classList.add('active');
    }
  });
}

// Notifications Badge
function initNotificationsBadge() {
  const badge = document.querySelector('.nav-badge');
  if (badge) {
    // Simulate notification count
    const count = localStorage.getItem('notificationCount') || '3';
    if (count > 0) {
      badge.textContent = count;
      badge.style.display = 'block';
    } else {
      badge.style.display = 'none';
    }
  }
}

// Chat Functionality
function initChat() {
  const chatInput = document.querySelector('#chat-input');
  const chatSendBtn = document.querySelector('#chat-send-btn');
  const chatContainer = document.querySelector('.chat-container');
  
  if (chatInput && chatSendBtn && chatContainer) {
    function sendMessage() {
      const message = chatInput.value.trim();
      if (message) {
        addChatMessage(message, 'outgoing');
        chatInput.value = '';
        
        // Auto-reply after 1 second
        setTimeout(() => {
          const replies = [
            'شكرًا، تم استلام رسالتك',
            'نحن هنا لمساعدتك',
            'سيتم الرد عليك قريبًا'
          ];
          const randomReply = replies[Math.floor(Math.random() * replies.length)];
          addChatMessage(randomReply, 'incoming');
        }, 1000);
      }
    }
    
    chatSendBtn.addEventListener('click', sendMessage);
    chatInput.addEventListener('keypress', function(e) {
      if (e.key === 'Enter') {
        sendMessage();
      }
    });
  }
}

function addChatMessage(text, type) {
  const chatContainer = document.querySelector('.chat-container');
  if (!chatContainer) return;
  
  const bubble = document.createElement('div');
  bubble.className = `chat-bubble ${type}`;
  bubble.innerHTML = `
    <div>${text}</div>
    <div class="chat-time">${new Date().toLocaleTimeString('ar-SA', { hour: '2-digit', minute: '2-digit' })}</div>
  `;
  
  chatContainer.appendChild(bubble);
  chatContainer.scrollTop = chatContainer.scrollHeight;
}

// Form Submissions
function initFormSubmissions() {
  // Login form
  const loginForm = document.querySelector('#login-form');
  if (loginForm) {
    loginForm.addEventListener('submit', function(e) {
      e.preventDefault();
      showToast('تم تسجيل الدخول بنجاح');
      setTimeout(() => {
        window.location.href = 'home.html';
      }, 1000);
    });
  }
  
  // Proof of delivery form
  const proofForm = document.querySelector('#proof-form');
  if (proofForm) {
    proofForm.addEventListener('submit', function(e) {
      e.preventDefault();
      showToast('تم إرسال إثبات التسليم بنجاح');
      setTimeout(() => {
        window.location.href = 'home.html';
      }, 1500);
    });
  }
  
  // Profile form
  const profileForm = document.querySelector('#profile-form');
  if (profileForm) {
    profileForm.addEventListener('submit', function(e) {
      e.preventDefault();
      showToast('تم حفظ التغييرات بنجاح');
    });
  }
  
  // Emergency form
  const emergencyForm = document.querySelector('#emergency-form');
  if (emergencyForm) {
    emergencyForm.addEventListener('submit', function(e) {
      e.preventDefault();
      showToast('تم إرسال بلاغك إلى مركز التحكم، سيتم التواصل معك قريبًا', 'warning');
      setTimeout(() => {
        window.location.href = 'home.html';
      }, 2000);
    });
  }
}

// Toast Messages
function showToast(message, type = 'success') {
  const toast = document.createElement('div');
  toast.className = 'toast';
  toast.style.background = type === 'success' ? 'var(--success-color)' : 'var(--warning-color)';
  toast.textContent = message;
  
  document.body.appendChild(toast);
  
  setTimeout(() => {
    toast.style.animation = 'slideIn 0.3s ease reverse';
    setTimeout(() => {
      toast.remove();
    }, 300);
  }, 3000);
}

// File Upload Preview
function handleFileUpload(input) {
  if (input.files && input.files[0]) {
    const reader = new FileReader();
    reader.onload = function(e) {
      const uploadArea = input.closest('.file-upload-area');
      if (uploadArea) {
        uploadArea.innerHTML = `
          <div class="file-upload-icon">✓</div>
          <div>تم رفع الملف: ${input.files[0].name}</div>
        `;
        uploadArea.style.borderColor = 'var(--success-color)';
        uploadArea.style.background = 'rgba(0, 184, 148, 0.1)';
      }
    };
    reader.readAsDataURL(input.files[0]);
  }
}

// Filter History
function filterHistory(period) {
  const items = document.querySelectorAll('.timeline-item');
  items.forEach(item => {
    // Simple simulation - in real app, this would filter by date
    item.style.display = 'block';
  });
  showToast(`تم عرض السجل للفترة: ${period}`);
}

// Update Progress
function updateProgress() {
  const progressFill = document.querySelector('.progress-fill');
  if (progressFill) {
    const current = parseInt(progressFill.style.width) || 0;
    const newWidth = Math.min(current + 10, 100);
    progressFill.style.width = newWidth + '%';
  }
}

// Start Trip
function startTrip(orderId) {
  showToast('تم بدء الرحلة بنجاح');
  setTimeout(() => {
    window.location.href = 'map.html';
  }, 1000);
}

// Complete Delivery
function completeDelivery() {
  showToast('تم تحديث حالة التسليم');
  setTimeout(() => {
    window.location.href = 'proof.html';
  }, 1000);
}

