import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyRegulatoryFactsheet {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    departmentName: {
      displayName: 'DepartmentName';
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    requirementCount: {
      displayName: 'RequirementCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    verifiedDate: {
      displayName: 'VerifiedDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
  };

  /**
   * Re-verifies a regulatory factsheet against official VCT government sources and updates the verification timestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly departmentName: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly requirementCount: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly verifiedDate: ActionParam.PrimitiveType<'timestamp'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Re-verifies a regulatory factsheet against official VCT government sources and updates the verification timestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyRegulatoryFactsheet.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyRegulatoryFactsheet.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Re-verifies a regulatory factsheet against official VCT government sources and updates the verification timestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} departmentName
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"integer">} requirementCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"timestamp">} verifiedDate
 */
export interface verifyRegulatoryFactsheet extends ActionDefinition<verifyRegulatoryFactsheet.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyRegulatoryFactsheet';
    description: 'Re-verifies a regulatory factsheet against official VCT government sources and updates the verification timestamp.';
    displayName: 'Verify Regulatory Factsheet';
    modifiedEntities: {
      RegulatoryFactsheet: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyRegulatoryFactsheet.ParamsDefinition;
    rid: 'ri.action.verify-regulatory-factsheet';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-regulatory-factsheet';

    signatures: verifyRegulatoryFactsheet.Signatures;
  };
  apiName: 'verifyRegulatoryFactsheet';
  type: 'action';
  unsanitizedApiName: 'verify-regulatory-factsheet';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyRegulatoryFactsheet: verifyRegulatoryFactsheet = {
  apiName: 'verifyRegulatoryFactsheet',
  type: 'action',
  unsanitizedApiName: 'verify-regulatory-factsheet',
  osdkMetadata: $osdkMetadata,
};
