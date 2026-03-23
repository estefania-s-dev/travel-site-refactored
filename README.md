# 🌊 Travel Site Refactored Build (v2.0)

> **Status:** Upgraded version featuring Custom Interactive Modals and Enhanced User Experience.

WanderSoul is a responsive travel booking interface designed with a "Glassy" aesthetic. This project has been significantly refactored from its original version to prioritize user experience and modern UI standards.

---

## 📈 Evolution: Version 1 vs. Version 2

While the project is still evolving, the transition from v1 to v2 focused on moving away from "stock" browser elements toward a fully branded, custom environment.

### 🎨 UI & Layout Upgrades

- **Custom Modals:** Eliminated all standard browser `alert()` boxes. All pop-ups (Welcome, Newsletter, Login Error, and Account Success) now use **jQuery UI Dialogs** styled with the WanderSoul signature color and pill-shaped buttons.
- **Glassy Aesthetic:** Improved the use of backdrop filters and linear gradients to create a high-end, modern travel agency feel.
- **Centered UI Design:** Refined the positioning of interactive elements to ensure the user's focus remains on the content.

### 🧠 Logic & Validation Improvements

- **Conditional Validation:** In v1, empty optional fields triggered errors. In v2, the script intelligently ignores **Phone** and **Special Accommodations** if left blank, only validating them if the user enters data.
- **Border Reset Logic:** Fixed the "Sticky Red" bug. Input borders now automatically reset to neutral once a user corrects a mistake and re-submits.
- **Hardened Security:** The Password RegEx was upgraded to require a mix of Uppercase, Lowercase, Numbers, and Special Characters (`@.#$!%*?&^`).

---

## 🛠️ Technologies Used

- **HTML5 & CSS3:** Creates a seamless visual experience with modern layout techniques and smooth transitions.
- **Bootstrap 5:** Ensures a professional, responsive grid that adapts perfectly to any screen size.
- **JavaScript (ES6):** Manages the interactive forms and ensures user data is handled correctly.
- **jQuery & jQuery UI:** Provides the "pop-up" windows and advanced interactive buttons.

---

## 📂 Deliverables Included

- **Modernized UI:** An updated interface featuring custom-styled dialogs and interactive pop-ups.
- **Refined Stylesheet:** A master CSS file optimized for better visual consistency and smoother transitions.
- **Application Prototype:** The fully refactored, responsive version of the website with enhanced user interaction.
- **Version History:** A documented record of the specific UI and logic improvements made since the original build.

---

## 📝 Roadmap for Future Changes

Although the UI is significantly improved, the following areas are identified for future technical updates:

- **Live Validation:** Transitioning from "Submit to Validate" to "On-the-fly" validation as the user types.
- **Database Integration:** Moving beyond `localStorage` to a permanent cloud-based user database.
- **Accessibility (a11y):** Adding ARIA labels and keyboard navigation support for the jQuery UI components.
- **Password Visibility:** Implementing a "Show/Hide" toggle for the password input field.

---

⏪ **Looking for the original?** View the [Original Academic Build](https://github.com/estefania-s-dev/travel-site-academic#readme) to see the initial school project foundation.
