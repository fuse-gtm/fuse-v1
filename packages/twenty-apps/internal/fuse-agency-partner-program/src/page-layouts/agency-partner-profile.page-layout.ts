import { CORE_OBJECT_IDS } from 'src/constants/core-identifiers';
import {
  FRONT_COMPONENT_IDS,
  PAGE_LAYOUT_IDS,
} from 'src/constants/universal-identifiers';
import { definePageLayout, PageLayoutTabLayoutMode } from 'twenty-sdk/define';

export default definePageLayout({
  universalIdentifier: PAGE_LAYOUT_IDS.partnerProfile,
  name: 'Agency Partner Profile',
  type: 'RECORD_PAGE',
  objectUniversalIdentifier: CORE_OBJECT_IDS.partnerProfile,
  tabs: [
    {
      universalIdentifier: PAGE_LAYOUT_IDS.overviewTab,
      title: 'Agency Overview',
      position: 60,
      icon: 'IconAffiliate',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: PAGE_LAYOUT_IDS.overviewWidget,
          title: 'Agency Overview',
          type: 'FRONT_COMPONENT',
          heightBehavior: 'TAB_VIEWPORT',
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier:
              FRONT_COMPONENT_IDS.overview,
          },
        },
      ],
    },
    {
      universalIdentifier: PAGE_LAYOUT_IDS.applicationReviewTab,
      title: 'Application Review',
      position: 70,
      icon: 'IconClipboardText',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: PAGE_LAYOUT_IDS.applicationReviewWidget,
          title: 'Application Review',
          type: 'FRONT_COMPONENT',
          heightBehavior: 'TAB_VIEWPORT',
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier:
              FRONT_COMPONENT_IDS.applicationReview,
          },
        },
      ],
    },
    {
      universalIdentifier: PAGE_LAYOUT_IDS.performanceTab,
      title: 'Performance',
      position: 80,
      icon: 'IconChartBar',
      layoutMode: PageLayoutTabLayoutMode.VERTICAL_LIST,
      widgets: [
        {
          universalIdentifier: PAGE_LAYOUT_IDS.performanceWidget,
          title: 'Performance',
          type: 'FRONT_COMPONENT',
          heightBehavior: 'TAB_VIEWPORT',
          configuration: {
            configurationType: 'FRONT_COMPONENT',
            frontComponentUniversalIdentifier: FRONT_COMPONENT_IDS.performance,
          },
        },
      ],
    },
  ],
});
