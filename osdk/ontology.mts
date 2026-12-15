import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-gyotaku under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objCrawledUrl = defineObject({
  apiName: "CrawledUrl",
  displayName: "Crawled URL",
  pluralDisplayName: "Crawled URLs",
  description: "A URL that has been or is scheduled to be crawled by the etzhayyim fleet and archived as gyotaku captures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    urlString: str(),
    normalizedUrl: str(),
    firstSeenTimestamp: ts(),
    lastCrawlTimestamp: ts(),
    crawlCount: int(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGyotakuCapture = defineObject({
  apiName: "GyotakuCapture",
  displayName: "Gyotaku Capture",
  pluralDisplayName: "Gyotaku Captures",
  description: "A single point-in-time snapshot of a crawled URL, representing one archival impression in the time-series record.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    captureTimestamp: ts(),
    httpStatusCode: int(),
    contentLengthBytes: int(),
    responseTimeMs: dbl(),
    contentHash: str(),
    isSuccessful: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objArchiveSession = defineObject({
  apiName: "ArchiveSession",
  displayName: "Archive Session",
  pluralDisplayName: "Archive Sessions",
  description: "A logical grouping of gyotaku captures organized by time window or crawl campaign, used to batch-process and review archival runs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    sessionLabel: str(),
    startedTimestamp: ts(),
    endedTimestamp: ts(),
    totalCaptures: int(),
    isComplete: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFleetNode = defineObject({
  apiName: "FleetNode",
  displayName: "Fleet Node",
  pluralDisplayName: "Fleet Nodes",
  description: "A node in the etzhayyim fleet responsible for performing crawls and storing gyotaku captures.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    nodeName: str(),
    regionCode: str(),
    capacitySlots: int(),
    lastHeartbeatTimestamp: ts(),
    isOnline: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objContentChange = defineObject({
  apiName: "ContentChange",
  displayName: "Content Change",
  pluralDisplayName: "Content Changes",
  description: "A detected difference between consecutive gyotaku captures of the same URL, used to surface meaningful page modifications over time.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    detectedTimestamp: ts(),
    changeType: str(),
    diffSizeBytes: int(),
    similarityScore: dbl(),
    isSignificant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReaderAccess = defineObject({
  apiName: "ReaderAccess",
  displayName: "Reader Access",
  pluralDisplayName: "Reader Accesses",
  description: "A record of a reader's interaction with the gyotaku archive, tracking which URLs and captures were viewed and for how long.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    readerId: str(),
    accessTimestamp: ts(),
    viewDurationMs: dbl(),
    captureIdsViewed: str(),
    isBookmarked: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasGyotakuCapture = defineLink({
  apiName: "hasGyotakuCapture",
  one: {
    object: objCrawledUrl,
    metadata: {
      apiName: "captures",
      displayName: "captures",
      pluralDisplayName: "captures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGyotakuCapture,
    metadata: {
      apiName: "crawledUrl",
      displayName: "crawledUrl",
      pluralDisplayName: "crawledUrl",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBelongsToArchiveSession = defineLink({
  apiName: "belongsToArchiveSession",
  one: {
    object: objGyotakuCapture,
    metadata: {
      apiName: "captures",
      displayName: "captures",
      pluralDisplayName: "captures",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArchiveSession,
    metadata: {
      apiName: "archiveSession",
      displayName: "archiveSession",
      pluralDisplayName: "archiveSession",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkExecutedByFleetNode = defineLink({
  apiName: "executedByFleetNode",
  one: {
    object: objGyotakuCapture,
    metadata: {
      apiName: "capturesViaExecutedByFleetNode",
      displayName: "capturesViaExecutedByFleetNode",
      pluralDisplayName: "capturesViaExecutedByFleetNode",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFleetNode,
    metadata: {
      apiName: "fleetNode",
      displayName: "fleetNode",
      pluralDisplayName: "fleetNode",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDetectsChangeBetween = defineLink({
  apiName: "detectsChangeBetween",
  one: {
    object: objGyotakuCapture,
    metadata: {
      apiName: "changes",
      displayName: "changes",
      pluralDisplayName: "changes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objContentChange,
    metadata: {
      apiName: "gyotakuCapture",
      displayName: "gyotakuCapture",
      pluralDisplayName: "gyotakuCapture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAccessedCapture = defineLink({
  apiName: "accessedCapture",
  one: {
    object: objReaderAccess,
    metadata: {
      apiName: "accesses",
      displayName: "accesses",
      pluralDisplayName: "accesses",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGyotakuCapture,
    metadata: {
      apiName: "gyotakuCapture",
      displayName: "gyotakuCapture",
      pluralDisplayName: "gyotakuCapture",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateCrawl = defineCreateObjectAction({
  objectType: objCrawledUrl,
  apiName: "initiate-crawl",
  displayName: "Initiate Crawl",
  description: "Trigger a new crawl of the specified URL, creating a GyotakuCapture record and updating the crawl count and last crawl timestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    urlString: reqStr(),
    normalizedUrl: reqStr(),
    firstSeenTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkCaptureSuccessful = defineCreateObjectAction({
  objectType: objGyotakuCapture,
  apiName: "mark-capture-successful",
  displayName: "Mark Capture Successful",
  description: "Mark a gyotaku capture as successfully completed, updating the isSuccessful flag and recording the final response metrics.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    captureTimestamp: reqTs(),
    httpStatusCode: reqInt(),
    contentLengthBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCloseArchiveSession = defineCreateObjectAction({
  objectType: objArchiveSession,
  apiName: "close-archive-session",
  displayName: "Close Archive Session",
  description: "Finalize an archive session by setting the ended timestamp and marking it as complete, preventing further captures from being added.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    sessionLabel: reqStr(),
    startedTimestamp: reqTs(),
    endedTimestamp: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateFleetNode = defineCreateObjectAction({
  objectType: objFleetNode,
  apiName: "deactivate-fleet-node",
  displayName: "Deactivate Fleet Node",
  description: "Take a fleet node offline by setting isOnline to false, halting any new crawl assignments to this node.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    nodeName: reqStr(),
    regionCode: reqStr(),
    capacitySlots: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagSignificantChange = defineCreateObjectAction({
  objectType: objContentChange,
  apiName: "flag-significant-change",
  displayName: "Flag Significant Change",
  description: "Mark a detected content change as significant, triggering notification to readers who have bookmarked the associated URL.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    detectedTimestamp: reqTs(),
    changeType: reqStr(),
    diffSizeBytes: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionBookmarkReaderAccess = defineCreateObjectAction({
  objectType: objReaderAccess,
  apiName: "bookmark-reader-access",
  displayName: "Bookmark Reader Access",
  description: "Bookmark a reader access session for later review, setting the isBookmarked flag to true.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    readerId: reqStr(),
    accessTimestamp: reqTs(),
    viewDurationMs: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
