(() => {
  // Modal functionality
  const modalRefs = {
    openModalBtn: document.querySelector("[data-modal-open]"),
    closeModalBtn: document.querySelector("[data-modal-close]"),
    modal: document.querySelector("[data-modal]"),
  };

  if (modalRefs.openModalBtn && modalRefs.closeModalBtn && modalRefs.modal) {
    modalRefs.openModalBtn.addEventListener("click", toggleModal);
    modalRefs.closeModalBtn.addEventListener("click", toggleModal);

    // Close modal when clicking on backdrop
    modalRefs.modal.addEventListener("click", (e) => {
      if (e.target === modalRefs.modal) {
        toggleModal();
      }
    });

    // Close modal on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && modalRefs.modal.classList.contains("is-open")) {
        toggleModal();
      }
    });

    function toggleModal() {
      modalRefs.modal.classList.toggle("is-open");
      document.body.style.overflow = modalRefs.modal.classList.contains("is-open") ? "hidden" : "";
    }
  }

  // Mobile menu functionality
  const menuRefs = {
    openMenuBtn: document.querySelector("[data-menu-open]"),
    closeMenuBtn: document.querySelector("[data-menu-close]"),
    menu: document.querySelector("[data-menu]"),
  };

  if (menuRefs.openMenuBtn && menuRefs.closeMenuBtn && menuRefs.menu) {
    menuRefs.openMenuBtn.addEventListener("click", toggleMenu);
    menuRefs.closeMenuBtn.addEventListener("click", toggleMenu);

    // Close menu when clicking on backdrop
    menuRefs.menu.addEventListener("click", (e) => {
      if (e.target === menuRefs.menu) {
        toggleMenu();
      }
    });

    // Close menu on escape key
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && menuRefs.menu.classList.contains("is-open")) {
        toggleMenu();
      }
    });

    function toggleMenu() {
      menuRefs.menu.classList.toggle("is-open");
      document.body.style.overflow = menuRefs.menu.classList.contains("is-open") ? "hidden" : "";
    }
  }
})();