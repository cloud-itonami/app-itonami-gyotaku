export const REPO_FULL_NAME = "cloud-itonami/app-itonami-gyotaku" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-gyotaku-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gyotakuwebarchive" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGyotaku" as const;
export const ONTOLOGY_DISPLAY_NAME = "Gyotaku Time-Series Web Archive" as const;
export const ONTOLOGY_SUMMARY = "Ontology for a time-series web archive (gyotaku) that captures, indexes, and lets readers walk back through historical snapshots of crawled URLs across the etzhayyim fleet." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/gyotaku-web-archive-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CrawledUrl": "entityId",
  "GyotakuCapture": "entityId",
  "ArchiveSession": "entityId",
  "FleetNode": "entityId",
  "ContentChange": "entityId",
  "ReaderAccess": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-crawl": {
    "objectType": "CrawledUrl",
    "primaryKey": "entityId"
  },
  "mark-capture-successful": {
    "objectType": "GyotakuCapture",
    "primaryKey": "entityId"
  },
  "close-archive-session": {
    "objectType": "ArchiveSession",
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
  "bookmark-reader-access": {
    "objectType": "ReaderAccess",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
