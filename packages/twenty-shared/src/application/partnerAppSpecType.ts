import { type ApplicationVariables } from '@/application/applicationVariablesType';
import { type SyncableEntityOptions } from '@/application/syncableEntityOptionsType';

// Specs reference the entities by ID before the SDK has built their manifests.
type PartnerAppDefinition = SyncableEntityOptions & {
  displayName: string;
  description: string;
  defaultRoleUniversalIdentifier: string;
  applicationVariables?: ApplicationVariables;
  packageJsonChecksum: string | null;
  yarnLockChecksum: string | null;
};

type PartnerLogicFunction = SyncableEntityOptions & {
  name: string;
  sourceHandlerPath: string;
  builtHandlerPath: string;
  builtHandlerChecksum: string | null;
  handlerName: string;
  toolInputSchema: Record<string, unknown>;
};

export const FUSE_PARTNER_TYPES = [
  'agency',
  'systems_integrator',
  'isv',
  'msp',
  'reseller',
  'consulting',
  'vc_pe',
  'professional_services',
] as const;

export const FUSE_PROGRAM_MECHANICS = [
  'referral',
  'services',
  'marketplace',
  'technology',
  'reseller',
] as const;

export const FUSE_COMMERCIAL_MODELS = [
  'commission',
  'flat_fee',
  'warrant',
  'revenue_share',
  'margin',
  'co_marketing',
  'product_benefits',
  'certifications',
] as const;

export type FusePartnerType = (typeof FUSE_PARTNER_TYPES)[number];

export type FuseProgramMechanic = (typeof FUSE_PROGRAM_MECHANICS)[number];

export type FuseCommercialModel = (typeof FUSE_COMMERCIAL_MODELS)[number];

export type PartnerAppSpecTaxonomy = {
  partnerType: FusePartnerType;
  programMechanics: FuseProgramMechanic[];
  commercialModels: FuseCommercialModel[];
  ecosystems?: string[];
};

export type PartnerAppStandardObjectExtension = {
  objectUniversalIdentifier: string;
  fields?: SyncableEntityOptions[];
  views?: SyncableEntityOptions[];
  pageLayouts?: SyncableEntityOptions[];
  navigationMenuItems?: SyncableEntityOptions[];
};

export type PartnerAppSeedData = SyncableEntityOptions & {
  targetObjectUniversalIdentifier: string;
  label: string;
  records: Array<Record<string, unknown>>;
};

export type PartnerAppInstallHooks = {
  preInstallLogicFunctionUniversalIdentifier?: string;
  postInstallLogicFunctionUniversalIdentifier?: string;
};

export type PartnerAppSpec = {
  application: PartnerAppDefinition;
  version: string;
  taxonomy: PartnerAppSpecTaxonomy;
  requiredApplicationVariables?: string[];
  applicationVariables?: ApplicationVariables;
  standardObjectExtensions: PartnerAppStandardObjectExtension[];
  customObjects: SyncableEntityOptions[];
  relationFields: SyncableEntityOptions[];
  roles: SyncableEntityOptions[];
  views: SyncableEntityOptions[];
  pageLayouts: SyncableEntityOptions[];
  navigationMenuItems: SyncableEntityOptions[];
  frontComponents: SyncableEntityOptions[];
  logicFunctions: PartnerLogicFunction[];
  skills: SyncableEntityOptions[];
  agents: SyncableEntityOptions[];
  installHooks?: PartnerAppInstallHooks;
  seedData: PartnerAppSeedData[];
};

export type PartnerAppSpecValidationIssueCode =
  | 'INVALID_PARTNER_TYPE'
  | 'INVALID_PROGRAM_MECHANIC'
  | 'INVALID_COMMERCIAL_MODEL'
  | 'AXIS_CONFLATION'
  | 'DUPLICATE_UNIVERSAL_IDENTIFIER'
  | 'MISSING_REQUIRED_APPLICATION_VARIABLE';

export type PartnerAppSpecValidationIssue = {
  code: PartnerAppSpecValidationIssueCode;
  path: string;
  message: string;
};

export type PartnerAppSpecValidationResult = {
  valid: boolean;
  issues: PartnerAppSpecValidationIssue[];
};
