# Démo Authentification Clerk – Expo/React Native

Bienvenue sur mon application de démonstration d’authentification, développée avec Expo, React Native, Clerk et Zod. Ce projet met en avant une intégration moderne de l’authentification utilisateur, avec une expérience fluide.

![Capture d'écran](/assets/images/screen.png)

## Présentation

Cette application propose un parcours d’inscription et de connexion sécurisé grâce à [Clerk](https://clerk.com/docs/expo/getting-started/quickstart/), une solution d’authentification complète pour les applications mobiles et web. La validation des formulaires est assurée par [Zod](https://zod.dev/), garantissant la fiabilité des données côté client.

### Fonctionnalités principales

- Inscription et connexion avec Clerk (gestion des sessions, vérification email, etc.)
- Validation des champs (email, mot de passe) avec Zod
- Interface simple
- Déconnexion sécurisée

## Installation et lancement

1. Clonez ce dépôt :

   ```bash
   git clone <url-du-repo>
   cd <nom-du-dossier>
   ```

2. Ajoutez un fichier `.env` à la racine du projet avec la clé suivante (obtenue sur votre dashboard Clerk) :

   ```env
   EXPO_PUBLIC_CLERK_PUBLISHABLE_KEY=Your_Key
   ```

3. Installez les dépendances :

   ```bash
   npm install
   ```

4. Lancez l’application :

   ```bash
   npx expo start
   ```

5. Scannez le QR code ou ouvrez l’app sur un simulateur/emulateur pour tester.

## Structure du projet

- `app/` : Contient les écrans principaux (authentification, accueil, etc.)
- `components/` : Composants réutilisables (champs de formulaire, boutons, etc.)
- `hooks/` : Hooks personnalisés pour la logique métier
- `constants/` : Thèmes et constantes globales

## Technologies utilisées

- [Expo](https://expo.dev/) & React Native
- [Clerk](https://clerk.com/docs/expo/getting-started/quickstart/) pour l’authentification
- [Zod](https://zod.dev/) pour la validation des formulaires
- [react-hook-form](https://react-hook-form.com/) pour la gestion des formulaires

## Pour aller plus loin

- [Documentation Clerk](https://clerk.com/docs)
- [Documentation Zod](https://zod.dev/)
- [Expo – Guide du routage](https://docs.expo.dev/router/introduction/)

---

N’hésitez pas à explorer le code, à tester les différents parcours utilisateur et à adapter ce projet à vos besoins professionnels ou personnels.

---

**Auteur : Kevin Nimi**  
k.nimi73@gmail.com
