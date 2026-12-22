const PluginName = 'Materialify';
const Prefix = 'mf';

/**
 * The name of the attribute that stores the icon identifier.
 */
const AttributeName = 'data-icon';

export default {
  PluginName,
  Prefix,
  classes: {
    titleIcon: `${Prefix}-title-icon`,
    inlineTitle: `${Prefix}-inline-title`,
  },
  attributes: {
    icon: AttributeName,
  },
};
