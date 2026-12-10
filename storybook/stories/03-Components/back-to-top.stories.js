import { compileTemplate } from '../../handlebars';
import { componentDecorator } from '../../decorators';
import backToTopTemplate from '../../../source/templates/03-Components/back-to-top/back-to-top.hbs?raw';

export default {
  title: 'Components/Back to Top',
  decorators: [componentDecorator],
  render: (args) => {
    const template = compileTemplate(backToTopTemplate);
    return template(args);
  },
  argTypes: {
    isVisible: {
      control: 'boolean',
    },
  },
  parameters: {
    docs: {
      codePanel: true,
    },
  },
};

export const Visible = {
  args: {
    isVisible: true,
  },
};

export const Hidden = {
  args: {
    isVisible: false,
  },
};
