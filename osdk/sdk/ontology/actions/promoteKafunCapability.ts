import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace promoteKafunCapability {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    capabilityName: {
      displayName: 'CapabilityName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deploymentStatus: {
      displayName: 'DeploymentStatus';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastVerified: {
      displayName: 'LastVerified';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    maturityLevel: {
      displayName: 'MaturityLevel';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    sourceResearchId: {
      displayName: 'SourceResearchId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Promote a capability to a higher maturity level based on research outcomes.
   */
  export interface Params {
    readonly capabilityName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deploymentStatus?: ActionParam.PrimitiveType<'string'> | null;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly lastVerified?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly maturityLevel: ActionParam.PrimitiveType<'integer'>;

    readonly sourceResearchId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Promote a capability to a higher maturity level based on research outcomes.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: promoteKafunCapability.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<promoteKafunCapability.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Promote a capability to a higher maturity level based on research outcomes.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} capabilityName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} [deploymentStatus]
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastVerified]
 * @param {ActionParam.PrimitiveType<"integer">} maturityLevel
 * @param {ActionParam.PrimitiveType<"string">} sourceResearchId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface promoteKafunCapability extends ActionDefinition<promoteKafunCapability.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'promoteKafunCapability';
    description: 'Promote a capability to a higher maturity level based on research outcomes.';
    displayName: 'Promote Kafun Capability';
    modifiedEntities: {
      KafunCapability: {
        created: true;
        modified: false;
      };
    };
    parameters: promoteKafunCapability.ParamsDefinition;
    rid: 'ri.action.promote-kafun-capability';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'promote-kafun-capability';

    signatures: promoteKafunCapability.Signatures;
  };
  apiName: 'promoteKafunCapability';
  type: 'action';
  unsanitizedApiName: 'promote-kafun-capability';
  osdkMetadata: typeof $osdkMetadata;
}

export const promoteKafunCapability: promoteKafunCapability = {
  apiName: 'promoteKafunCapability',
  type: 'action',
  unsanitizedApiName: 'promote-kafun-capability',
  osdkMetadata: $osdkMetadata,
};
