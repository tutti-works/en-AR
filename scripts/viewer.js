const modelViewer = document.querySelector("#viewer");

// ARがサポートされていない場合に、ARボタンを非表示にする
if (modelViewer) {
  modelViewer.addEventListener("ar-status", (event) => {
    if (event.detail.status === "failed") {
      document.body.classList.add("ar-not-supported");
    }
  });
}
