# Health Design System

The Health Design System (HDS) is a design system for Australian Government Department of Health, Disability and Ageing which is built on top of the [Gold Design System](https://gold.designsystemau.org/).

## Style Guide
View the [Style Guide](https://healthgovau.github.io/health-design-system/) for documentation on how to use the Health Design System components.

The style guide is generated using [Storybook](https://storybook.js.org/).

## Dependencies
ESLint uses an Airbnb-compatible flat configuration with Prettier formatting.
Run `node --test tests/eslint.test.mjs` to check the lint configuration.

* [jQuery v3+](https://jquery.com/)

### Optional
* [jQuery UI autocomplete](https://jqueryui.com/download/#!version=1.12.1&components=110000010001000000100000100000000000000000000000)
* [LazyLoad](https://github.com/verlok/lazyload)
* [FancyBox](http://fancyapps.com/fancybox/3/)
* [TippyJs](https://github.com/atomiks/tippyjs)

These are included in the [javascript library](js/libraries) folder for convenience.

Disable any of the optional libraries and related functionality by simply not including the library.
You can find information on what functionality is provided by each library in the relevant component of the [Style Guide](https://healthgovau.github.io/health-design-system/).

## Installation

### Option 1: install as NPM package

The HDS can be added to a project as an npm package.

```
npm install @health.gov.au/health-design-system
```

You can generate a HTML version of Health Design System style guide in a project using the following cli command. The Style Guide will be located in the generated `hds_style_guide` directory and can be viewed by opening the `./hds_style_guide/index.html` file in a browser.

```sh
npx healthds build-guide
```

You can import the HDS core sass file into your project using `@import "@health.gov.au/health-design-system/source/sass/all"`. This assumes the `node_modules` directory is included in you SASS build path.

JavaScript source files are available in `@health.gov.au/health-design-system/health-design-system/source/js/src/`.

Compiled version of CSS and JavaScript assets can be found in `@health.gov.au/health-design-system/build/css/` and `@health.gov.au/health-design-system/build/js/` respectively.



### Option 2: Out of the box

Simply download and include the css and js files from the [build](build) folder.
Include any [library scripts](build/js/libraries).

### Option 3: Build yourself

Clone, git submodule or download the repository.

Requires [Node.js](https://nodejs.org/)

Build using the built in Gulp tasks:

`npm install` and then run:
  * `npm run gulp`: Builds development and production ready CSS and JS files.
  * `npm run gulp watch`: Watches for changes and rebuilds.

Or you can import the core sass file into your pipeline `@import "health-design-system/source/sass/all.scss"`

Source javascript files are available in `health-design-system/source/js/src`.

## Command line tool

A command line tool is available if you installed the HDS as a npm package.

| Command | Description |
| --- | --- |
| `npx healthds build-guide` | Copies the HTML version of the HDS Style Guide to the `hds_style_guide` directory in the current working directory. |
| `npx healthds help` | Displays information on command usage. |

## Project structure

The following is a description of important directories/files used in the project.

| Directory | Description |
| --- | --- |
| `.storybook/` | Storybook configuration. |
| `.storybook/HealthDesignSystemTheme.js` | Health Design System Storybook theme configuration. |
| `.storybook/main.mjs` | Storybook project configuration, including story locations, addons, framework, and static asset directories. |
| `.storybook/manager-head.html` | `<head>` element content for the style guide UI page. |
| `.storybook/manager.js` | Style guide UI configuration. |
| `.storybook/preview-head.html` | `<head>` element content used within in the `<iframe>` element used to render stories. |
| `.storybook/preview.js` | Shared preview configuration for stories and docs, including documentation settings and lazy-image refresh behavior. |
| `build/` | Compiled CSS and JavaScript files for distribution with the Health Design System. |
| `docs/` | Compiled HTML version of the HDS component library (aka. the Style Guide). Guide can be access by opening `docs/index.html` in a browser. This is the directory used to server the style guide site in Github pages (designsystem.health.gov.au). |
| `node_modules/` | Project dependencies added by NPM. |
| `source/js/` | JavaScript source files. Includes JavaScript libraries as well as custom code. |
| `source/sass/` | SASS source files used to generate component specific CSS. |
| `source/sass/components/@gov.au/` | Overrides to styles provided by the DTA Design System should be placed in this directory. Overrides should be placed in a SASS partial file with the same name as the file in which the style is defined within the DTA Design System. |
| `source/sass/components/@health/` | Styling for custom HDS components. These are components which are not a part of the DTA Design System. |
| `source/templates/` | Templates providing component markup. The markup for the introductory pages of this style guide can also be found here. |
| `storybook/` | Storybook specific configuration settings for individual components and pages. Utilities to assist with story generation are also found here.|
| `storybook/stories/` | Component and page level [stories](https://storybook.js.org/docs/get-started/whats-a-story). |
| `storybook/stories/handlebars.js` | Provides compileTemplate() method, which enables the rendering of Handlebar templates containing nested template partials. |
| `playwright/` | Playwright visual regression tests. |
| `public/` | Static files which can be access by the Storybook style guide generator. |
| `public/build/` | Compiled HDS CSS, JavaScript, and libraries served to Storybook stories. |
| `public/images/` | Static images used in the style guide (e.g. thumbnail images for cards, Departmental logo, etc.). |
| `public/themes/` | Stylesheets for the Storybook manager and story previews. |
| `public/themes/manager.css` | CSS styles for the Storybook UI. These styles are not applied to the stories which are rendered within an iframe. |
| `public/themes/stories.css` | CSS styles for the Storybook stories. These styles are scoped within the iframe used to render individual stories/components. |
| `public/themes/health/theme.css` | Health Design System styles applied to the Storybook preview iframe. |
| `public/data.js` | Contains dummy data used to support the display of some components. |

## Health Design System development

Ensure you are running the correct version of Node.js.

```
nvm use
```

Activate Git pre-commit hook.

```
npm start
```

Install dependencies:

```
npm install
```

Start the Storybook development environment. This will generate a local link to view the Style Guide. The style guide will be automatically updated when changes are made to the component source files. Note that to see any SASS related styling changes you will need to compile any SASS changes using either `npm run gulp` or `npm run gulp:watch`.

```
npm run storybook:run
```

To build a static HTML version of the Style Guide use the following command.

```
npm run storybook:build
```

The HDS uses [Gulp](https://gulpjs.com) to create compiled versions of the HDS CSS and JavaScript assets. The compiled files will be created in the `build/` directory:

```
npm run gulp
```

## Creating a component

A component consists of two parts. The first is the markup, styling and behaviour of the component itself. These are defined using HTML, CSS/SASS, and JavaScript specific to the component itself and contain no style guide integration. The second part is the integration of the component with the style guide generator (i.e. Storybook integration). These two parts of the component are separated in the codebase.

The following is an example of the files which may typically be used to define a component and integrate that component with Storybook.

### Component specific files

| File | Description |
| --- | --- |
| `/source/templates/03-Components/my-component/my-component.hbs` | Template file containing the markup for the My Component component. Templates are build using the [Handlebars](https://handlebarsjs.com/) template framework. |
| `/source/templates/03-Components/my-component/my-component--progress.hbs` | Template file containing the markup for the Progress variant of the My Component component. You do not need to provide a separate variant template if it uses the same markup as the default component. |
| `/source/js/src/health.my-component.js` | Custom JavaScript used by the My Component component. This file is optional. |
| `/source/sass/components/@health/_health-my-component.scss` | SASS file used to generate the styles used by the My Component component. A reference to this file should be placed in the `./_components.scss` file so that it will be compiled correctly. |

### Storybook integration files

| File | Description |
| --- | --- |
| `/storybook/stores/03-Components/my-component.stories.js` | Used to register the My Component component and its variants with Storybook. Contains additional information including placeholder values for the component template. |
| `/storybook/stores/03-Components/my-component.mdx` | My Component component documentation. The file is optional. |
| `/storybook/stores/03-Components/my-component--default.md` | Provides content for the notes panel for the Default variant of the My Component component. This file is optional. |
| `/storybook/stores/03-Components/my-component--progress.md` | Provides content for the notes panel for the Progress variant of the My Component component. This file is optional. |


## Publish npm package

These instructions assume you are working in an WSL2 environment.

Log into npmjs.com.

```
BROWSER=wslview npm login --scope @health.gov.au
```
Publish packge.
```
BROWSER=wslview npm publish
```
