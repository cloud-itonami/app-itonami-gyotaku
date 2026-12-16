export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gyotaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gyotaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gyotakuwebarchive" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGyotaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gyotaku Time-Series Web Archive" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a time-series web archive (gyotaku) that captures, indexes, and exposes historical snapshots of URLs crawled across the etzhayyim fleet." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "gyotakuWebArchiveToRepositoryAnchor",
    "fromObject": "ArchiveSession",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "gyotakuWebArchiveToCanonicalParent",
    "fromObject": "ArchiveSession",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 6 as const;
export const SDK_PACKAGE_NAME = "@itonami/gyotaku-web-archive-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ArchiveSession": "entityId",
  "CrawledUrl": "entityId",
  "GyotakuCapture": "entityId",
  "FleetNode": "entityId",
  "ContentChange": "entityId",
  "ReaderAccess": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-crawl-session": {
    "objectType": "ArchiveSession",
    "primaryKey": "entityId"
  },
  "mark-capture-successful": {
    "objectType": "GyotakuCapture",
    "primaryKey": "entityId"
  },
  "deactivate-fleet-node": {
    "objectType": "FleetNode",
    "primaryKey": "entityId"
  },
  "flag-significant-change": {
    "objectType": "ContentChange",
    "primaryKey": "entityId"
  },
  "close-archive-session": {
    "objectType": "ArchiveSession",
    "primaryKey": "entityId"
  },
  "grant-reader-access": {
    "objectType": "ReaderAccess",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
