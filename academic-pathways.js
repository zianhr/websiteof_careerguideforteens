// Select the tab buttons and the pathway panels they control.
const pathwayTabs = document.querySelectorAll("[data-pathway-tab]");
const pathwayPanels = document.querySelectorAll("[data-pathway-panel]");

// When a tab is clicked, activate its button and show the matching pathway panel.
pathwayTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    const selected = tab.dataset.pathwayTab;

    pathwayTabs.forEach((item) => {
      item.classList.toggle("active", item === tab);
    });

    pathwayPanels.forEach((panel) => {
      panel.classList.toggle("active", panel.dataset.pathwayPanel === selected);
    });
  });
});
