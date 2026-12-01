/* =====================================================================
   CARAVAN WEBSITE — CONTENT FILE
   ---------------------------------------------------------------------
   Edit the text below to update the website. You never need to open
   index.html. After editing, upload this file to GitHub (replace the
   old one) and the site updates in 1–2 minutes.

   RULES SO NOTHING BREAKS
   • Only change text that sits inside quotes: "like this"
   • Keep every comma at the end of a line.
   • If your text needs a quote mark inside it, use ’ (curly) instead.
   • New images go in the img folder; type their exact file name here.
   ===================================================================== */

window.CARAVAN = {

  /* ---------- INSTAGRAM ---------- */
  instagram: "https://www.instagram.com/caravan_arabic_cuisine?jplx=MXE2MDIzN281bDJyNw==",

  /* ---------- BRANCHES ----------
     One branch  → the contact section looks like it does now.
     Two or more → each branch shows its name, address, and its own
                   “Call” and “Directions” links.
     TO ADD A BRANCH: copy everything from {  to  }, (including the
     comma), paste it below the last branch, and change the details.
     The FIRST branch’s number is the one shown in the footer.       */
  branches: [
    {
      name:         "Thalassery",
      address:      ["Jubilee Road, Pilakool,", "Thalassery, Kerala"],
      phone:        "+917025500222",        // number that is dialled (no spaces)
      phoneDisplay: "+91 7025500222",       // how the number is shown
      mapsSearch:   "Caravan Restaurant Jubilee Road Pilakool Thalassery",
    },
  ],

  /* ---------- NUMBERS ---------- */
  yearsServing: 8,        // the 1 → 8+ counter at the top, and the About numbers
  googleRating: 4.1,      // rating circle + stars
  dishesCount:  70,       // “70+ dishes & drinks”

  /* ---------- ABOUT PARAGRAPH ---------- */
  about: "For eight years, Caravan has brought the slow-grilled, generously spiced food of the Arabian kitchen to Thalassery. Whole chickens marinated and kissed by charcoal. Mandi rice slow-cooked in aromatic broth. Shawarmas, wraps and loaded fries, with fresh juices, mojitos and creamy Arabian shakes to cool it all down. Made the same way, every single time.",

  /* ---------- SCROLLING GOLD STRIP ---------- */
  marquee: [
    "Shawaya", "Alfaham", "Arabian mandi", "Rumali shawarma",
    "Loaded fries", "Mojitos", "Arabian shakes", "Fresh juices",
  ],

  /* ---------- CARAVAN'S PICKS (best with 3) ----------
     photo     = image file in the img folder
     menuPage  = which menu page opens on “See on menu”            */
  picks: [
    {
      photo:       "pick-mandi.webp",
      tag:         "Signature mandi",
      name:        "Egyptian Alfaham Mandi",
      description: "Egyptian-spiced alfaham, chargrilled over charcoal and laid over fragrant, slow-cooked mandi rice.",
      sizes:       ["Quarter", "Half", "Full"],
      menuPage:    "menu-06.jpg",
    },
    {
      photo:       "pick-afghani.webp",
      tag:         "From the grill",
      name:        "Afghani Chicken BBQ",
      description: "Mildly spiced Afghani marinade, grilled until the edges char and the inside stays juicy and tender.",
      sizes:       ["Quarter", "Half", "Full"],
      menuPage:    "menu-05.jpg",
    },
    {
      photo:       "pick-shawaya.webp",
      tag:         "House classic",
      name:        "Caravan Shawaya",
      description: "Whole chicken marinated in aromatic spices and slow-grilled over charcoal for a smoky, crisp skin.",
      sizes:       ["Quarter", "Half", "Full"],
      menuPage:    "menu-05.jpg",
    },
  ],

  /* ---------- MENU PAGES (in the order they appear) ----------
     To UPDATE a page: upload the new image with the SAME file name.
     To ADD a page: upload the image, then add a line here.
     To REMOVE a page: delete its line.                           */
  menuPages: [
    { file: "menu-00.jpg", name: "Cover" },
    { file: "menu-02.jpg", name: "Burger & sandwich" },
    { file: "menu-03.jpg", name: "Wraps & quick bites" },
    { file: "menu-04.jpg", name: "Fries & breads" },
    { file: "menu-05.jpg", name: "Shawaya & alfaham" },
    { file: "menu-06.jpg", name: "Mandi & rice" },
    { file: "menu-07.jpg", name: "Shakes & mojitos" },
    { file: "menu-08.jpg", name: "Juices & Arabian shakes" },
  ],

};
