import { defineApplicationRole } from 'twenty-sdk/define';
import {
  DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  OBJECT_IDS,
} from 'src/constants/universal-identifiers';

export default defineApplicationRole({
  universalIdentifier: DEFAULT_ROLE_UNIVERSAL_IDENTIFIER,
  label: 'Fuse partner operator',
  description:
    'Default operator role for shared Fuse partner profiles, programs, and enrollments.',
  icon: 'IconAffiliate',
  canBeAssignedToUsers: true,
  recordsPermissions: {
    canReadAllRecords: true,
    canUpdateAllRecords: false,
    canSoftDeleteAllRecords: false,
    canDestroyAllRecords: false,
    objects: [
      {
        objectUniversalIdentifier: OBJECT_IDS.partnerProfile,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.partnerProgram,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
      {
        objectUniversalIdentifier: OBJECT_IDS.partnerEnrollment,
        canReadAllRecords: true,
        canUpdateAllRecords: true,
        canSoftDeleteAllRecords: true,
        canDestroyAllRecords: false,
      },
    ],
  },
});
