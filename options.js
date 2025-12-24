// 設定を読み込み
function loadSettings() {
  chrome.storage.local.get({
    autoRedirect: false,
    showModal: true
  }, (result) => {
    document.getElementById('autoRedirect').checked = result.autoRedirect;
    document.getElementById('showModal').checked = result.showModal;
  });
}

// 設定を保存
function saveSettings() {
  const autoRedirect = document.getElementById('autoRedirect').checked;
  const showModal = document.getElementById('showModal').checked;
  
  chrome.storage.local.set({
    autoRedirect: autoRedirect,
    showModal: showModal
  }, () => {
    // 保存完了メッセージを表示
    const status = document.getElementById('status');
    status.style.display = 'block';
    status.classList.add('success');
    
    // 2秒後にメッセージを隠す
    setTimeout(() => {
      status.style.display = 'none';
      status.classList.remove('success');
    }, 2000);
  });
}

// 自動リダイレクトとモーダル表示の排他制御
function handleAutoRedirectChange() {
  const autoRedirect = document.getElementById('autoRedirect');
  const showModal = document.getElementById('showModal');
  
  if (autoRedirect.checked) {
    showModal.checked = false;
    showModal.disabled = true;
  } else {
    showModal.disabled = false;
    if (!showModal.checked) {
      showModal.checked = true; // どちらかは有効にする
    }
  }
}

function handleShowModalChange() {
  const autoRedirect = document.getElementById('autoRedirect');
  const showModal = document.getElementById('showModal');
  
  if (showModal.checked) {
    autoRedirect.checked = false;
    autoRedirect.disabled = true;
  } else {
    autoRedirect.disabled = false;
    if (!autoRedirect.checked) {
      autoRedirect.checked = true; // どちらかは有効にする
    }
  }
}

// イベントリスナーを設定
document.addEventListener('DOMContentLoaded', () => {
  loadSettings();
  
  document.getElementById('save').addEventListener('click', saveSettings);
  document.getElementById('autoRedirect').addEventListener('change', handleAutoRedirectChange);
  document.getElementById('showModal').addEventListener('change', handleShowModalChange);
});