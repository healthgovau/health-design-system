# Health Design System

The Health Design System (HDS) is a design system for Australian Government Department of Health, Disability and Ageing which is built on top of the [Gold Design System](https://gold.designsystemau.org/).

## Style Guide
View the [Style Guide](https://healthgovau.github.io/health-design-system/) for documentation on how to use the Health Design System components.

The style guide is built using [Fractal](https://github.com/frctl/fractal).

### Storybook proof of concept

The Storybook proof of concept covers all components, configured variants, and
alternate component templates, including form controls, navigation, page regions,
bands, metadata, references, typography, and utilities. Full-page templates are
not included. Start it with `npm run storybook` or build it with
`npm run storybook:build`.

Storybook refreshes the HDS lazy loader after rendering stories and docs.
After changing the lazy loader, rebuild with `npm run gulp` and copy
`build/js/hds.js` into `public/build/js/`, which Storybook serves.
Add `tags: ["wip"]` to a story or component's default export to display a
work-in-progress badge in Storybook.

Stories explicitly import their Handlebars templates and configuration data,
and select variant arguments. Shared component templates are registered directly
as native Handlebars partials; templates pass their data explicitly, for example
`{{> @card card}}` or `{{> @image image=featuredImage}}`. Composite component
configurations provide the complete nested example data. Partials do not import
stories, look up story arguments, or automatically merge component defaults.

The shared `withPagePreview` decorator reuses the existing preview layout in
isolated frames. This preserves page-load JavaScript, nested Handlebars components,
and optional libraries (for example autocomplete, lazy-loaded images, and
tooltips), and keeps Quick exit navigation inside its preview. Controls update
the preview context. The preview frames are 600px high and scroll for taller
examples; use Storybook's viewport controls to check responsive layouts.

This is exploratory; Fractal remains the tool used to build the full style guide.
Run `npm run storybook:test` to check variant data, native partial composition,
and template compatibility.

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

### Usage

#### Option 1: install as NPM package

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



#### Option 2: Out of the box

Simply download and include the css and js files from the [build](build) folder.
Include any [library scripts](build/js/libraries).

#### Option 3: Build yourself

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
| `.storybook/manager-head.html` | Contains the content of the <head> element for the style guide UI page. |
| `.storybook/manager.js` | Style guide UI configuration. |
| `.storybook/preview-head.html` | Contains the content of the `<head>` element for the page in the `<iframe>` used to render stories. |
| `.storybook/preview.js` | Shared preview configuration for stories and docs, including documentation settings and lazy-image refresh behavior. |
| `build/` | Compiled CSS and JavaScript files for distribution with the Health Design System. |
| `docs/` | Compiled HTML version of the HDS component library (aka. the Style Guide). Guide can be access by opening `docs/index.html` in a browser.  |
| `node_modules/` | Project dependencies added by NPM. |
| `source/js/` | JavaScript source files. Include JavaScript libraries as well as custom code. |
| `source/sass/` | SASS source files |
| `source/sass/components/@gov.au/` | Overrides to styles provided by the DTA Design System should be placed in this directory. Overrides should be placed in a SASS partial file with the same name as the file in which the style is defined within the DTA Design System. |
| `source/sass/components/@health/` | Styling for custom HDS components. These are components which are not a part of the DTA Design System. |
| `source/templates/` | Templates providing the markup for components. The markup for the introductory pages of this style guide can also be found here. |
| `storybook/` | Storybook specific configuration settings for individual components and pages. Utility scripts to assist with story generation are also found here.|
| `storybook/stories/` | Component and page level [stories](https://storybook.js.org/docs/get-started/whats-a-story) can be found here. |
| `playwright/` | Playwright visual regression tests. |
| `public/` | Static files which can be access by the Storybook style guide generator. |
| `public/build/` | Compiled HDS CSS, JavaScript, and libraries served to Storybook stories. |
| `public/images/` | Static images used in the style guide (e.g. thumbnail images for cards, Departmental logo, etc.). |
| `public/themes/` | Stylesheets for the Storybook manager and story previews. |
| `public/themes/manager.css` | CSS styles for the Storybook UI. These styles are not applied to the stories which are rendered within an iframe. |
| `public/themes/stories.css` | CSS styles for the Storybook stories. These styles are scoped within the iframe used to render individual stories. |
| `public/themes/health/theme.css` | Health Design System styles applied to the Storybook preview iframe. |
| `public/data.js` | Contains dummy data used to support the display of some components. |

## Health Design System development

Activate Git pre-commit hook.

```
npm start
```

Install dependencies:

```
npm install
```

Start Fractal development server. This will generate a local link to view the Style Guide. The style guide will be automatically updated when changes are made to the component source files. Note that to see any SASS related styling changes you will need to compile any SASS changes using either `npm run gulp` or `npm run gulp:watch`.

```
npm run fractal:start
```

To build a static HTML version of the Style Guide use the following command. After building the Style Guide can be accessed by opening `docs/index.html` file in a browser.

```
npm run fractal:build
```

The HDS uses [Gulp](https://gulpjs.com) to create compiled versions of the HDS CSS and JavaScript assets. The compiled files will be created in the `build/` directory:

```
npm run gulp
```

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
