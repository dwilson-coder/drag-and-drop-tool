# Build Your Toolbox

A small, dependency-free drag-and-drop demo. Users can add icons from a library to a toolbox, where the icons are automatically sorted into categories.

## Features

- Drag icons from the library into the toolbox.
- Click an icon to add it as an alternative to dragging.
- Use Enter or Space to add a focused icon with a keyboard.
- Automatically sort selected icons by category.
- Remove icons from the toolbox.
- Use a responsive layout that stacks the panels on smaller screens.

## Project structure

```text
├── index.html
├── css/
│   └── style.css
└── js/
    └── app.js
```

## Run the project

No packages or build tools are required.

1. Download or clone this project.
2. Keep the files in the structure shown above.
3. Open `index.html` in a browser.

## How it works

Each icon in `js/app.js` has a category in the `tools` array. When an icon is added, the app uses that category to place it in the matching section of the toolbox.

The app supports clicking and keyboard activation as alternatives to dragging. This is useful on touch devices or for people who prefer not to use drag-and-drop.

## Customize

To add an icon, add an item to the `tools` array in `js/app.js`:

```js
{ id: "react", name: "React", icon: "⚛️", category: "Frontend" }
```

To add a category, include its name in the `categories` array and assign it to one or more tools.

## License
MIT License


Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
