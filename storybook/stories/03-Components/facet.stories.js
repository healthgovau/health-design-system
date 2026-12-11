import { compileTemplate } from "../../handlebars";
import { componentDecorator } from "../../decorators";
import facetTemplate from '../../../source/templates/03-Components/facet/facet.hbs?raw';

export default {
  title: 'Components/Facet',
  args: {},
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(facetTemplate);
    return template(args);
  },
};

export const Default = {};
