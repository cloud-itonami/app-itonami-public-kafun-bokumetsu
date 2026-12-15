import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace authorizeKafunAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionName: {
      displayName: 'ActionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    costEstimate: {
      displayName: 'CostEstimate';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    executionDate: {
      displayName: 'ExecutionDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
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
    isCompleted: {
      displayName: 'IsCompleted';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    regionCode: {
      displayName: 'RegionCode';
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
   * Authorize and schedule a pollen eradication action based on verified capabilities.
   */
  export interface Params {
    readonly actionName: ActionParam.PrimitiveType<'string'>;

    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly costEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompleted?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Authorize and schedule a pollen eradication action based on verified capabilities.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: authorizeKafunAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<authorizeKafunAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Authorize and schedule a pollen eradication action based on verified capabilities.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} actionName
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"double">} [costEstimate]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"timestamp">} [executionDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompleted]
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface authorizeKafunAction extends ActionDefinition<authorizeKafunAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'authorizeKafunAction';
    description: 'Authorize and schedule a pollen eradication action based on verified capabilities.';
    displayName: 'Authorize Kafun Action';
    modifiedEntities: {
      KafunAction: {
        created: true;
        modified: false;
      };
    };
    parameters: authorizeKafunAction.ParamsDefinition;
    rid: 'ri.action.authorize-kafun-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'authorize-kafun-action';

    signatures: authorizeKafunAction.Signatures;
  };
  apiName: 'authorizeKafunAction';
  type: 'action';
  unsanitizedApiName: 'authorize-kafun-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const authorizeKafunAction: authorizeKafunAction = {
  apiName: 'authorizeKafunAction',
  type: 'action',
  unsanitizedApiName: 'authorize-kafun-action',
  osdkMetadata: $osdkMetadata,
};
