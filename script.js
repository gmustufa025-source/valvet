function orderNow(flavour){
  let popup = document.getElementById("popup");
  let text = document.getElementById("popup-text");
  if(flavour){ text.innerText = "Your " + flavour + " is on the way! 🍦"; }
  else { text.innerText = "Your VELVETTE order is on the way! 🍦"; }
  popup.style.display = "flex";
}
function closePopup(){
  document.getElementById("popup").style.display = "none";
}