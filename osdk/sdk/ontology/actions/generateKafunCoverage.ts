import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace generateKafunCoverage {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    coveragePercent: {
      displayName: 'CoveragePercent';
      multiplicity: false;
      nullable: false;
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    regionsCovered: {
      displayName: 'RegionsCovered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    regionsTotal: {
      displayName: 'RegionsTotal';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    reportDate: {
      displayName: 'ReportDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Generate a new coverage report aggregating completed eradication actions.
   */
  export interface Params {
    readonly coveragePercent: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly regionsCovered: ActionParam.PrimitiveType<'integer'>;

    readonly regionsTotal?: ActionParam.PrimitiveType<'integer'> | null;

    readonly reportDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Generate a new coverage report aggregating completed eradication actions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: generateKafunCoverage.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<generateKafunCoverage.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Generate a new coverage report aggregating completed eradication actions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} coveragePercent
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"integer">} regionsCovered
 * @param {ActionParam.PrimitiveType<"integer">} [regionsTotal]
 * @param {ActionParam.PrimitiveType<"timestamp">} reportDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface generateKafunCoverage extends ActionDefinition<generateKafunCoverage.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'generateKafunCoverage';
    description: 'Generate a new coverage report aggregating completed eradication actions.';
    displayName: 'Generate Kafun Coverage Report';
    modifiedEntities: {
      KafunCoverageReport: {
        created: true;
        modified: false;
      };
    };
    parameters: generateKafunCoverage.ParamsDefinition;
    rid: 'ri.action.generate-kafun-coverage';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'generate-kafun-coverage';

    signatures: generateKafunCoverage.Signatures;
  };
  apiName: 'generateKafunCoverage';
  type: 'action';
  unsanitizedApiName: 'generate-kafun-coverage';
  osdkMetadata: typeof $osdkMetadata;
}

export const generateKafunCoverage: generateKafunCoverage = {
  apiName: 'generateKafunCoverage',
  type: 'action',
  unsanitizedApiName: 'generate-kafun-coverage',
  osdkMetadata: $osdkMetadata,
};
