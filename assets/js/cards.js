
function openForm() {
  document.getElementsByClassName("popupForm")[0].style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeForm() {
  document.getElementsByClassName("popupForm")[0].style.display = "none";
  document.body.style.overflow = "auto";
}
