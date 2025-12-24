(() => {
  // 設定を取得して実行
  chrome.storage.local.get({
    autoRedirect: false,
    showModal: true
  }, (settings) => {
    const englishUrl = location.href.replace("/ja-jp/", "/en-us/");
    
    // 自動リダイレクトが有効な場合
    if (settings.autoRedirect) {
      location.href = englishUrl;
      return;
    }
    
    // モーダル表示が有効な場合
    if (settings.showModal) {
      showModal(englishUrl);
    }
  });

  function showModal(englishUrl) {
    const modal = document.createElement("div");
    modal.innerHTML = `
      <div class="modal-content">
        <button class="close-btn">×</button>
        <a href="${englishUrl}">Switch to English</a>
      </div>
    `;

    Object.assign(modal.style, {
      position: "fixed",
      top: "0",
      left: "0",
      width: "100%",
      height: "100%",
      background: "rgba(0, 0, 0, 0.8)",
      zIndex: "999999",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    });

    const modalContent = modal.querySelector(".modal-content");
    Object.assign(modalContent.style, {
      position: "relative",
      width: "80vw",
      height: "80vh",
      background: "#0078d4",
      borderRadius: "16px",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
    });

    const closeBtn = modal.querySelector(".close-btn");
    Object.assign(closeBtn.style, {
      position: "absolute",
      top: "20px",
      right: "30px",
      background: "none",
      border: "none",
      color: "#fff",
      fontSize: "48px",
      cursor: "pointer",
      fontWeight: "bold",
    });

    const link = modal.querySelector("a");
    Object.assign(link.style, {
      color: "#0078d4",
      textDecoration: "none",
      padding: "30px 60px",
      background: "#fff",
      borderRadius: "12px",
      fontSize: "48px",
      fontWeight: "bold",
      transition: "all 0.2s ease",
      width: "70%",
      height: "70%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
    });

    link.addEventListener("mouseenter", () => {
      link.style.background = "#f3f9ff";
    });

    link.addEventListener("mouseleave", () => {
      link.style.background = "#fff";
    });

    closeBtn.addEventListener("click", () => {
      modal.style.display = "none";
    });

    document.body.appendChild(modal);
  }
})();
