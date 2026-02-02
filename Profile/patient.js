const _close = document.querySelector(".btn-floating-close");

if (_close) {
    _close.addEventListener("click", () => {
        window.close();
    });
}