<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-gyotaku — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-gyotaku-v1`
- **Display Name**: Gyotaku Time-Series Web Archive
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `gyotakuWebArchiveToRepositoryAnchor` -> `gov.RepositoryAnchor`, `gyotakuWebArchiveToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 6 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `ArchiveSession` (PK: `entityId`) — A bounded session that governs a batch of crawl operations against a set of URLs.
- `CrawledUrl` (PK: `entityId`) — A URL entry tracked by the archive, serving as the anchor for all associated captures.
- `GyotakuCapture` (PK: `entityId`) — A single point-in-time snapshot of a crawled URL, forming one frame of the time-series archive.
- `FleetNode` (PK: `entityId`) — A compute node in the etzhayyim fleet responsible for executing crawl and capture operations.
- `ContentChange` (PK: `entityId`) — A detected change in page content between consecutive captures, flagged for significance review.
- `ReaderAccess` (PK: `entityId`) — An access grant allowing a reader to browse historical captures for a specific URL or session.
