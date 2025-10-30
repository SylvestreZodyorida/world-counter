# ✍️ Compteur de Mots

Analysez vos textes en détail avec des statistiques complètes.

## ✨ Fonctionnalités

- 📝 Comptage de mots
- ⌨️ Comptage de caractères (avec et sans espaces)
- 📄 Nombre de paragraphes
- 💬 Nombre de phrases
- ⏱️ Temps de lecture estimé
- 📋 Copie dans le presse-papier

## 🚀 Utilisation

1. Écrivez ou collez votre texte dans la zone de texte
2. Les statistiques se mettent à jour en temps réel
3. Utilisez le bouton "Copier" pour dupliquer votre texte

## 📊 Statistiques Disponibles

- **Mots** : Nombre total de mots
- **Caractères** : Nombre total de caractères (avec espaces)
- **Caractères (sans espaces)** : Nombre sans espaces
- **Paragraphes** : Nombre de paragraphes séparés par des lignes vides
- **Phrases** : Nombre de phrases séparées par . ! ?
- **Temps de lecture** : Estimation basée sur 200 mots/min

## 🛠️ Technologies

- HTML5
- CSS3 (Grid Layout)
- JavaScript (ES6+)
- Regex pour l'analyse
- Clipboard API

## 📋 Cas d'Usage

- Rédacteurs de contenu
- Étudiants
- Blogueurs
- Copywriters
- Journalistes

## ⚙️ Calcul du Temps de Lecture

La formule utilisée est basée sur une lecture moyenne de 200 mots par minute.

```
Temps = Nombre de mots / 200
```

## 🎨 Design

- Interface épurée et moderne
- Statistiques affichées en cartes
- Mise à jour en temps réel
- Animations fluides

## 📱 Responsive

Adapté pour mobile, tablette et desktop.

## 🌐 Déploiement

- Netlify
- Vercel
- GitHub Pages
- Tout hébergeur statique

## 💡 Personnalisation

Modifiez la vitesse de lecture dans `script.js` :
```javascript
const readingTime = Math.ceil(words.length / 200); // 200 mots/min
```

## 📄 Licence

MIT License

