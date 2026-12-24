// These are the categories shown in both the icon library and the toolbox.
const categories = ["Frontend", "Backend", "Design"];

// Each tool has an ID, display name, icon, and category.
// The category tells the app where to place it in the toolbox.
const tools = [
  { id: "html", name: "HTML", icon: "🌐", category: "Frontend" },
  { id: "css", name: "CSS", icon: "🎨", category: "Frontend" },
  { id: "js", name: "JavaScript", icon: "🟨", category: "Frontend" },
  { id: "node", name: "Node.js", icon: "🟩", category: "Backend" },
  { id: "python", name: "Python", icon: "🐍", category: "Backend" },
  { id: "database", name: "Database", icon: "🗄️", category: "Backend" },
  { id: "figma", name: "Figma", icon: "🟣", category: "Design" }
];

// A Set keeps track of the IDs of tools currently in the toolbox.
// It also makes it easy to check whether a tool has already been added.
const selected = new Set();

// Get the page elements that this script needs to update or listen to.
const library = document.querySelector("#library");
const toolbox = document.querySelector("#toolbox");
const selectedTools = document.querySelector("#selected-tools");
const status = document.querySelector("#status");

// Build the icon library, grouping the available tools by category.
function renderLibrary() {
  library.innerHTML = categories.map(category => {
    // Find the tools for this category and create a card for each one.
    const cards = tools
      .filter(tool => tool.category === category)
      .map(tool => `
        <div
          class="tool"
          draggable="true"
          tabindex="0"
          role="button"
          data-id="${tool.id}"
          aria-label="Add ${tool.name}"
        >
          <span class="icon" aria-hidden="true">${tool.icon}</span>
          ${tool.name}
        </div>
      `)
      .join("");

    // Return one category heading and its group of tool cards.
    return `
      <section class="category">
        <h3>${category}</h3>
        <div class="grid">${cards}</div>
      </section>
    `;
  }).join("");
}

// Build the toolbox, showing selected tools under their matching categories.
function renderToolbox() {
  selectedTools.innerHTML = categories.map(category => {
    // Find selected tools that belong to this category.
    const items = tools.filter(tool =>
      tool.category === category && selected.has(tool.id)
    );

    // Show the selected tools, or a message if the category is empty.
    const content = items.length
      ? items.map(tool => `
          <div class="added-tool">
            <span>${tool.icon} ${tool.name}</span>
            <button type="button" data-remove="${tool.id}">
              Remove
            </button>
          </div>
        `).join("")
      : `<p class="empty">Drop tools here</p>`;

    // Return one category heading and its selected tools.
    return `
      <section class="category">
        <h3>${category}</h3>
        ${content}
      </section>
    `;
  }).join("");
}

// Add a tool to the selection, then redraw the toolbox.
// The tool's category determines where it appears.
function addTool(id) {
  const tool = tools.find(item => item.id === id);

  // Stop if the ID doesn't match one of the tools.
  if (!tool) return;

  // Prevent the same tool from being added more than once.
  if (selected.has(id)) {
    status.textContent = `${tool.name} is already in your toolbox.`;
    return;
  }

  // Save the tool's ID, redraw the toolbox, and announce the result.
  selected.add(id);
  renderToolbox();
  status.textContent = `${tool.name} added under ${tool.category}.`;
}

// Remove a tool from the selection, redraw the toolbox, and announce the result.
function removeTool(id) {
  const tool = tools.find(item => item.id === id);

  // Stop if the tool doesn't exist or isn't currently selected.
  if (!tool || !selected.has(id)) return;

  selected.delete(id);
  renderToolbox();
  status.textContent = `${tool.name} removed.`;
}

// Draw the initial icon library and empty toolbox when the page loads.
renderLibrary();
renderToolbox();

// Add a tool when someone clicks its card.
// This is also a convenient alternative to dragging, including on mobile.
library.addEventListener("click", event => {
  const card = event.target.closest("[data-id]");
  if (card) addTool(card.dataset.id);
});

// Allow keyboard users to add the focused tool with Enter or Space.
library.addEventListener("keydown", event => {
  if (event.key !== "Enter" && event.key !== " ") return;

  const card = event.target.closest("[data-id]");
  if (!card) return;

  // Prevent Space from scrolling the page when used to activate a tool.
  event.preventDefault();
  addTool(card.dataset.id);
});

// Save the tool's ID in the drag data when dragging starts.
// The drop handler uses this ID to find and add the tool.
library.addEventListener("dragstart", event => {
  const card = event.target.closest("[data-id]");
  if (!card) return;

  event.dataTransfer.setData("text/plain", card.dataset.id);
  event.dataTransfer.effectAllowed = "copy";
});

// Allow a dragged tool to be dropped on the toolbox.
// Preventing the default dragover behavior enables dropping.
toolbox.addEventListener("dragover", event => {
  event.preventDefault();
  toolbox.classList.add("drag-over");
});

// Remove the highlight when the dragged item leaves the toolbox.
toolbox.addEventListener("dragleave", event => {
  if (!toolbox.contains(event.relatedTarget)) {
    toolbox.classList.remove("drag-over");
  }
});

// Read the dragged tool's ID and add it to the toolbox.
// addTool() places it under the category stored in the tool data.
toolbox.addEventListener("drop", event => {
  event.preventDefault();
  toolbox.classList.remove("drag-over");

  const id = event.dataTransfer.getData("text/plain");
  addTool(id);
});

// Listen for clicks on Remove buttons and remove the matching tool.
selectedTools.addEventListener("click", event => {
  const button = event.target.closest("[data-remove]");
  if (button) removeTool(button.dataset.remove);
});
