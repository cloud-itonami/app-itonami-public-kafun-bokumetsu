<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-public-kafun-bokumetsu — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-public-kafun-bokumetsu-v1`
- **Display Name**: Kafun Bokumetsu Pollen Eradication Fund Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `kafunBokumetsuPollenEradicationToRepositoryAnchor` -> `gov.RepositoryAnchor`, `kafunBokumetsuPollenEradicationToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 3 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `KafunResearchRecord` (PK: `entityId`) — A research artifact documenting experimental or observational work on sugi/hinoki pollen eradication methods, including DID-derived provenance.
- `KafunCapability` (PK: `entityId`) — A capability artifact derived from research, representing a reusable operational ability for pollen eradication.
- `KafunFieldAction` (PK: `entityId`) — An actionable record representing a deployed field intervention for pollen eradication, linked to capabilities and research.
- `KafunCoverageReport` (PK: `entityId`) — A coverage report aggregating research, capability, and action records to assess fund-level eradication progress.
- `KafunActorDeclaration` (PK: `entityId`) — An actor declaration artifact (kotodama.jsonld) identifying the responsible party for a set of pollen eradication operations.
