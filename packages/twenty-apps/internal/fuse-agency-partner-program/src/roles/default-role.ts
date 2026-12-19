import { defineApplicationRole } from 'twenty-sdk/define';
import {
  CORE_OBJECT_IDS,
  STANDARD_OBJECT_IDS,
} from 'src/constants/core-identifiers';
import {
  DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  OBJECT_IDS,
} from 'src/constants/universal-identifiers';

export default defineApplicationRole({
  universalIdentifier: DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  label: 'Fuse agency partner operator',
  description:
    'Default operator role for agency applications, service capabilities, resources, attribution, and tasks.',
  icon: 'IconAffiliate',
  canBeAssignedToUsers: true,
  recordsPermissions: {
    canReadAllRecords: true,
    canUpdateAllRecords: false,
    canSoftDeleteAllRecords: false,
    canDestroyAllRecords: false,
    objects: [
      {
        objectUniversalIdentifier: STANDARD_OBJECT_IDS.company,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: STANDARD_OBJECT_IDS.person,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: CORE_OBJECT_IDS.partnerProfile,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: CORE_OBJECT_IDS.partnerEnrollment,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: false,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.agencyApplication,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.agencyServiceCapability,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.agencyResource,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.agencyAttribution,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.agencyTask,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.agencyGroup,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.agencyReviewEvent,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.agencyReferralEvent,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.agencyReferralRollup,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
    ],
  },
});
