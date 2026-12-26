// Le formulaire prépare un email dans le logiciel de messagerie du visiteur.
const contactForm = document.getElementById("contactForm");
contactForm.addEventListener("submit", function(event) {
  event.preventDefault();
  const nom = document.getElementById("nom").value;
  const email = document.getElementById("email").value;
  const sujet = document.getElementById("sujet").value;
  const message = document.getElementById("message").value;
  const corps = "Nom : " + nom + "%0D%0AEmail : " + email + "%0D%0A%0D%0A" + encodeURIComponent(message);
  const lien = "mailto:jmaleya2004@gmail.com?subject=" + encodeURIComponent(sujet) + "&body=" + corps;
  document.getElementById("contactFeedback").textContent =
    "Votre application de messagerie va s'ouvrir. Vérifiez le message avant de l'envoyer.";
  window.location.href = lien;
});
