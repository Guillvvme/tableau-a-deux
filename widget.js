// Widget « Notre tableau » pour l'app Scriptable (iPhone).
// Le plus simple : dans la page du tableau, touche « Widget » puis « Copier le script » :
// les trois valeurs ci-dessous y sont déjà remplies.

const DB_URL = "A_REMPLIR";   // ex. https://mon-projet-default-rtdb.europe-west1.firebasedatabase.app
const CODE = "A_REMPLIR";     // le code du tableau (ce qui suit # dans le lien)
const PAGE = "A_REMPLIR";     // le lien complet du tableau, ouvert quand on touche le widget

const w = new ListWidget();
w.backgroundColor = Color.white();
w.url = PAGE;
w.setPadding(8, 8, 6, 8);

let data = null;
try {
  data = await new Request(`${DB_URL}/boards/${CODE}/image.json`).loadJSON();
} catch (e) {}

if (data && typeof data.d === "string" && data.d.includes(",")) {
  const img = Image.fromData(Data.fromBase64String(data.d.split(",")[1]));
  const wi = w.addImage(img);
  wi.centerAlignImage();
  wi.applyFittingContentMode();
  w.addSpacer(2);
  const when = w.addDate(new Date(data.t));
  when.applyRelativeStyle();
  when.font = Font.systemFont(10);
  when.textColor = new Color("#8a919c");
  when.centerAlignText();
} else {
  w.addSpacer();
  const t = w.addText("Tableau vide.\nTouche pour dessiner.");
  t.font = Font.mediumSystemFont(13);
  t.textColor = new Color("#5d6470");
  t.centerAlignText();
  w.addSpacer();
}

// iOS décide du moment exact ; on lui demande toutes les 5 minutes.
w.refreshAfterDate = new Date(Date.now() + 5 * 60 * 1000);

if (config.runsInWidget) Script.setWidget(w);
else await w.presentLarge();
Script.complete();
