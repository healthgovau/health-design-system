import compileTemplate from "../../handlebars";
import { componentDecorator } from "../../decorators";
import templateSource from '../../../source/templates/03-Components/file/file.hbs?raw';

const renderFile = compileTemplate(templateSource);

export default {
  title: 'Components/File',
  decorators: [componentDecorator],
  render: () => `<div class="au-body au-grid">${renderFile({})}</div>`,
};

export const Default = {};
