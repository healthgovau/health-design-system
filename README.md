# Health Design System

The Health Design System (HDS) is the Australian Government Department of Health, Disability and Ageing design system for health.gov.au and related products. It builds on the [Gold Design System](https://gold.designsystemau.org/).

## Documentation

The [HDS Style Guide](https://healthgovau.github.io/health-design-system/) explains how to use the components.

The style guide is built with [Storybook](https://storybook.js.org/).

## Requirements

- Node.js 24 or later
- npm
- [jQuery 3 or later](https://jquery.com/)

HDS also supports these optional libraries:

- [jQuery UI autocomplete](https://jqueryui.com/download/#!version=1.12.1&components=110000010001000000100000100000000000000000000000)
- [LazyLoad](https://github.com/verlok/lazyload)
- [FancyBox](http://fancyapps.com/fancybox/3/)
- [Tippy.js](https://github.com/atomiks/tippyjs)

Optional library files are included in [build/js/libraries](build/js/libraries). Omit a library and its related functionality if you do not need it. Component-specific usage is documented in the Style Guide.

## Install HDS

Choose the setup that suits your project.

### Install from npm

Add HDS to an npm project:

```sh
npm install @health.gov.au/health-design-system
```

Generate a local copy of the HTML Style Guide:

```sh
npx healthds build-guide
```

This creates an `hds_style_guide` directory. Open `hds_style_guide/index.html` in a browser to view it.

To import the core SASS file, add the package's `source/sass/` directory to your SASS include path, then use:

```scss
@import "@health.gov.au/health-design-system/source/sass/all";
```

The package includes:

- SASS source: `source/sass/`
- JavaScript source: `source/js/src/`
- Compiled CSS: `build/css/`
- Compiled JavaScript: `build/js/`

### Use the prebuilt files

Download or copy the repository, then include the CSS and JavaScript files from the `build/` directory. Include any required files from `build/js/libraries/`.

### Build from source

Clone or download the repository and install the dependencies:

```sh
npm install
```

Build the compiled CSS and JavaScript:

```sh
npm run gulp
```

To rebuild automatically as source files change:

```sh
npm run gulp:watch
```

You can also import the core SASS file from your own build pipeline:

```scss
@import "health-design-system/source/sass/all.scss";
```

## Command line tool

The HDS CLI is available when HDS is installed as an npm package.

| Command | Description |
| --- | --- |
| `npx healthds build-guide` | Create the HTML Style Guide in `hds_style_guide` in the current directory. |
| `npx healthds help` | Display command usage information. |

## HDS Development

### Set up the project

From a WSL2 or Linux environment:

```sh
nvm use
npm start
npm install
```

- `nvm use` selects the Node.js version in `.nvmrc`.
- `npm start` activates the Git pre-commit hook.
- `npm install` installs project dependencies.

### Run Storybook

Start the local Storybook development environment:

```sh
npm run storybook:run
```

Storybook updates when component source files change. Rebuild SASS with `npm run gulp` or `npm run gulp:watch` when changing SASS files.

Build a static copy of the Style Guide:

```sh
npm run storybook:build
```

The static output is written to `docs/`.

### Build CSS and JavaScript

The HDS uses [Gulp](https://gulpjs.com/) to compile CSS and JavaScript into `build/`:

```sh
npm run gulp
```

## Project structure

| Path | Purpose |
| --- | --- |
| `.storybook/` | Storybook configuration. |
| `build/` | Compiled CSS, JavaScript, and libraries for distribution. |
| `docs/` | Compiled HTML Style Guide used for GitHub Pages. Open `docs/index.html` to view it locally. |
| `node_modules/` | npm dependencies. |
| `playwright/` | Playwright visual regression tests and scripts. |
| `public/` | Static assets and styles made available to Storybook. |
| `public/build/` | Compiled HDS assets served to Storybook stories. |
| `public/images/` | Images used throughout the Style Guide. |
| `public/themes/` | Styles for the Storybook manager and preview iframe. |
| `public/data.js` | Dummy data used by component stories. |
| `source/js/` | JavaScript source, libraries, and custom behavior. |
| `source/sass/` | SASS source used to generate component styles. |
| `source/sass/components/@gov.au/` | Overrides for styles inherited from the Gold Design System. |
| `source/sass/components/@health/` | Styles for HDS-specific components. |
| `source/templates/` | Component templates and introductory page markup. |
| `storybook/` | Storybook helpers and configuration. |
| `storybook/stories/` | Component and page stories. |
| `storybook/handlebars.js` | Exposes `compileTemplate()` for rendering Handlebars templates and partials. |

## Create a component

A component has two parts:

1. Component implementation: component markup, styling, and behavior in `source/`.
2. Storybook integration: examples, metadata, and documentation in `storybook/`.

The following files are typical for a component.

### Component files

| Path | Purpose |
| --- | --- |
| `source/templates/03-Components/my-component/my-component.hbs` | Default component markup. |
| `source/templates/03-Components/my-component/my-component--progress.hbs` | Optional markup for the "progress" variant of the component.  |
| `source/js/src/health.my-component.js` | Optional custom JavaScript. |
| `source/sass/components/@health/_health-my-component.scss` | Optional custom styles. Import this partial from `_components.scss` for it to be compiled. |

### Storybook files

| Path | Purpose |
| --- | --- |
| `storybook/stories/03-Components/my-component.stories.js` | Registers the component and variants in Storybook. |
| `storybook/stories/03-Components/my-component.mdx` | Optional component documentation. |
| `storybook/stories/03-Components/my-component--default.md` | Optional notes for the default variant. The content in this file will appear in the Notes panel for the default variant. |
| `storybook/stories/03-Components/my-component--progress.md` | Optional notes for the default variant. The content in this file will appear in the Notes panel for the progress variant. |

Templates use the [Handlebars](https://handlebarsjs.com/) template framework. Use `compileTemplate()` from [storybook/handlebars.js](storybook/handlebars.js) when rendering templates in stories as it supports nested templates.

## Publish the npm package

The following instructions are for a WSL2 environment.

Log in to npm:

```sh
BROWSER=wslview npm login --scope @health.gov.au
```

Publish the package:

```sh
BROWSER=wslview npm publish
```

## Run tests

### Linting

Run the ESLint configuration test:

```sh
node --test tests/eslint.test.mjs
```

### Storybook and Handlebars

Run the Storybook and Handlebars tests:

```sh
npm run storybook:test
```

ESLint uses an Airbnb-compatible flat configuration with Prettier formatting.

### Visual regression tests

Visual regression testing is performed using a curated set of reference images. Testing is performed using the Playwright framework.

1. Build the test environment.
    ```sh
    npm run playwright:build
    ```
2. Run the tests to compare against the reference images.
    ```sh
    # Run all tests.
    npm run playwright:run

    # Run individual test.
    npm run playwright:run -- tooltip.spec.js

    # Run all tests with matching test name.
    npm run playwright:run -- --grep "Tool"
    ```
3. View test results.
    ```sh
    npm run playwright:open
    ```
4. Update reference images. If you have made deliberate changes to the HDS you will need to update the reference images to include those changes.
    ```sh
    # Update all reference images.
    npm run playwright:reference

    # Update references images for an individual test.
    npm run playwright:reference -- tooltip.spec.js

    # Update references images with matching test name.
    npm run playwright:reference -- --grep "Tool"
    ```
