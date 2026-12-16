import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deployKafunFieldAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionDescription: {
      displayName: 'ActionDescription';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actionStatus: {
      displayName: 'ActionStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    canonicalTargetId: {
      displayName: 'CanonicalTargetId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    deployedAt: {
      displayName: 'DeployedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    deploymentRegion: {
      displayName: 'DeploymentRegion';
      multiplicity: false;
      nullable: false;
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
    ontologyVerificationState: {
      displayName: 'OntologyVerificationState';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    outcomeScore: {
      displayName: 'OutcomeScore';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    repositoryAnchorId: {
      displayName: 'RepositoryAnchorId';
      multiplicity: false;
      nullable: true;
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
   * Deploys a new field action linked to an available capability for pollen eradication.
   */
  export interface Params {
    readonly actionDescription: ActionParam.PrimitiveType<'string'>;

    readonly actionStatus: ActionParam.PrimitiveType<'string'>;

    readonly canonicalTargetId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly deployedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly deploymentRegion: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly ontologyVerificationState?: ActionParam.PrimitiveType<'string'> | null;

    readonly outcomeScore?: ActionParam.PrimitiveType<'double'> | null;

    readonly repositoryAnchorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Deploys a new field action linked to an available capability for pollen eradication.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deployKafunFieldAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deployKafunFieldAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Deploys a new field action linked to an available capability for pollen eradication.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionDescription
 * @param {ActionParam.PrimitiveType<"string">} actionStatus
 * @param {ActionParam.PrimitiveType<"string">} [canonicalTargetId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [deployedAt]
 * @param {ActionParam.PrimitiveType<"string">} deploymentRegion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [ontologyVerificationState]
 * @param {ActionParam.PrimitiveType<"double">} [outcomeScore]
 * @param {ActionParam.PrimitiveType<"string">} [repositoryAnchorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deployKafunFieldAction extends ActionDefinition<deployKafunFieldAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deployKafunFieldAction';
    description: 'Deploys a new field action linked to an available capability for pollen eradication.';
    displayName: 'Deploy Field Action';
    modifiedEntities: {
      KafunFieldAction: {
        created: true;
        modified: false;
      };
    };
    parameters: deployKafunFieldAction.ParamsDefinition;
    rid: 'ri.action.deploy-kafun-field-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deploy-kafun-field-action';

    signatures: deployKafunFieldAction.Signatures;
  };
  apiName: 'deployKafunFieldAction';
  type: 'action';
  unsanitizedApiName: 'deploy-kafun-field-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const deployKafunFieldAction: deployKafunFieldAction = {
  apiName: 'deployKafunFieldAction',
  type: 'action',
  unsanitizedApiName: 'deploy-kafun-field-action',
  osdkMetadata: $osdkMetadata,
};
