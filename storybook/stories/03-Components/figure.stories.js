import { compileTemplate } from '../../handlebars';
import { componentDecorator } from '../../decorators';
import figureTemplate from '../../../source/templates/03-Components/figure/figure.hbs?raw';

export default {
  title: 'Components/Figure',
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(figureTemplate);
    return template(args);
  },
};

export const Default = {};
