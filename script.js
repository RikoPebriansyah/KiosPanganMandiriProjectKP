let selectedProduct = "";

function openPopup(product){
  selectedProduct = product;
  document.getElementById("popupProduct").innerText = product;
  document.getElementById("orderPopup").style.display = "block";
}

function closePopup(){
  document.getElementById("orderPopup").style.display = "none";
}

function sendWA(){
  let text = `Halo, saya ingin memesan ${selectedProduct}`;
  window.open(`https://wa.me/6289527055144?text=${encodeURIComponent(text)}`);
}

function filterProduct(category){
  let cards = document.querySelectorAll(".product-card");
  cards.forEach(card=>{
    card.style.display =
      category === "all" || card.dataset.category === category
      ? "block" : "none";
  });

  document.querySelectorAll(".category button").forEach(btn=>{
    btn.classList.remove("active");
  });
  event.target.classList.add("active");

}
