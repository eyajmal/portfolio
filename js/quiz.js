// Quiz : les réponses sont vérifiées lorsque le visiteur valide le formulaire.
const questions = [
  {q:"Quel langage sert principalement à structurer une page web ?", options:["CSS","HTML","Python","SQL"], answer:1, explanation:"HTML organise le contenu d'une page web."},
  {q:"Quel langage permet de modifier l'apparence d'une page ?", options:["CSS","Java","C","PHP"], answer:0, explanation:"CSS définit les couleurs, les tailles, les espacements et la mise en page."},
  {q:"Quel langage ajoute de l'interactivité à une page web ?", options:["HTML","SQL","JavaScript","XML"], answer:2, explanation:"JavaScript permet de réagir aux actions du visiteur."},
  {q:"Quelle balise HTML crée un lien ?", options:["<img>","<a>","<p>","<linktext>"], answer:1, explanation:"La balise <a> crée un lien hypertexte."},
  {q:"Quel attribut donne une adresse à une image ?", options:["src","href","alt","id"], answer:0, explanation:"L'attribut src indique le chemin de l'image."},
  {q:"Quel sélecteur CSS cible un élément ayant id=\"menu\" ?", options:[".menu","#menu","menu","*menu"], answer:1, explanation:"# est utilisé pour sélectionner un identifiant."},
  {q:"Quelle propriété CSS définit l'espace intérieur d'un élément ?", options:["margin","padding","border","float"], answer:1, explanation:"Padding représente l'espace entre le contenu et la bordure."},
  {q:"Quelle propriété CSS arrondit les coins d'un bloc ?", options:["text-align","border-radius","font-style","z-index"], answer:1, explanation:"border-radius permet d'arrondir les angles."},
  {q:"Quelle balise représente le contenu principal d'une page ?", options:["<footer>","<nav>","<main>","<aside>"], answer:2, explanation:"La balise sémantique main contient le contenu principal."},
  {q:"Quelle instruction déclare une variable en JavaScript ?", options:["let","echo","define","int"], answer:0, explanation:"let déclare une variable dont la valeur peut changer."},
  {q:"Quel événement se produit lorsqu'on clique sur un bouton ?", options:["onload","onchange","onclick","onfocusout"], answer:2, explanation:"onclick est déclenché lors d'un clic."},
  {q:"Quelle structure permet de répéter des instructions ?", options:["if","for","switch","return"], answer:1, explanation:"La boucle for répète un bloc d'instructions."}
];

const questionsContainer = document.getElementById("questionsContainer");
const quizForm = document.getElementById("quizForm");
const quizResult = document.getElementById("quizResult");

function afficherQuestions() {
  let contenu = "";
  for (let i = 0; i < questions.length; i++) {
    contenu += `<section class="quiz-question" id="question-${i}">
      <h2>${i + 1}. ${questions[i].q}</h2>`;
    for (let j = 0; j < questions[i].options.length; j++) {
      contenu += `<label class="quiz-option">
        <input type="radio" name="q${i}" value="${j}" required>
        ${questions[i].options[j]}
      </label>`;
    }
    contenu += `</section>`;
  }
  questionsContainer.innerHTML = contenu;
}

function corrigerQuiz(event) {
  event.preventDefault();
  let score = 0;
  let corrections = "<h3>Correction des réponses</h3><ol>";
  for (let i = 0; i < questions.length; i++) {
    const choix = document.querySelector(`input[name="q${i}"]:checked`);
    const valeur = choix ? Number(choix.value) : -1;
    if (valeur === questions[i].answer) {
      score++;
      corrections += `<li class="correct-answer">${questions[i].options[questions[i].answer]} — Bonne réponse.</li>`;
    } else {
      corrections += `<li class="wrong-answer">Bonne réponse : ${questions[i].options[questions[i].answer]}.</li>`;
    }
    corrections += `<p>${questions[i].explanation}</p>`;
  }
  corrections += "</ol>";
  const note = (score * 20 / questions.length).toFixed(2);
  quizResult.innerHTML = `<div class="quiz-result"><h2>Votre résultat : ${score}/${questions.length}</h2>
    <p class="mb-3">Note sur 20 : <strong>${note}/20</strong></p>${corrections}</div>`;
  quizResult.scrollIntoView({behavior:"smooth"});
}

quizForm.addEventListener("submit", corrigerQuiz);
quizForm.addEventListener("reset", function() {
  quizResult.innerHTML = "";
});
afficherQuestions();
