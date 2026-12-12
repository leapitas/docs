import type {SidebarsConfig} from '@docusaurus/plugin-content-docs';

const sidebars: SidebarsConfig = {
  leapAroSidebar: [
    'intro',
    'installation',
    {
      type: 'category',
      label: 'Setup',
      collapsed: false,
      items: [
        'setup/setup',
        'setup/connect-altinn',
        'setup/license',
      ],
    },
    {
      type: 'category',
      label: 'Share Register',
      collapsed: false,
      items: [
        'register/share-classes',
        'register/shareholders',
        'register/share-transactions',
        'register/capital-and-dividends',
      ],
    },
    {
      type: 'category',
      label: 'Filing the Statement',
      collapsed: false,
      items: [
        'filing/guide',
        'filing/feedback-and-corrections',
      ],
    },
    'faq',
  ],
};

export default sidebars;
