/declaracion de variables globales/;
let MAIN;
let MODAL_POST_SECTION;
let BTN_SHOW_POST;
let BTN_CANCEL_POST;

/FUNCIONES/;
const showPostModal = () => {
  MAIN.style.display = "none";
  MODAL_POST.style.display = "block";

  setTimeout(() => {
    MODAL_POST.style.transform = "translateY(0)";
  });
};

const ClosePostModal = () => {
  MAIN.style.display = "block";
  MODAL_POST.style.transform = "translateY(100vh)";
};

/cuando se cargue el dom/;
window.addEventListener("load", () => {
  MAIN = document.querySelector("#main");
  MODAL_POST = document.querySelector("#modal-post-section");
  BTN_SHOW_POST = document.querySelector("#btn-upload-post");
  BTN_CANCEL_POST = document.querySelector("#btn-post-cancel");
  BTN_SHOW_POST.addEventListener("click", showPostModal);
  BTN_CANCEL_POST.addEventListener("click", ClosePostModal);
});
