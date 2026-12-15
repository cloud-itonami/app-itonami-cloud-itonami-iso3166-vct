import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace fulfillStatutoryObligation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    complianceDeadline: {
      displayName: 'ComplianceDeadline';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    isFulfilled: {
      displayName: 'IsFulfilled';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    sectionNumber: {
      displayName: 'SectionNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    statuteReference: {
      displayName: 'StatuteReference';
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
   * Marks a statutory obligation as fulfilled and records the compliance evidence.
   */
  export interface Params {
    readonly complianceDeadline: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isFulfilled?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly sectionNumber: ActionParam.PrimitiveType<'string'>;

    readonly statuteReference: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a statutory obligation as fulfilled and records the compliance evidence.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: fulfillStatutoryObligation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<fulfillStatutoryObligation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a statutory obligation as fulfilled and records the compliance evidence.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} complianceDeadline
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isFulfilled]
 * @param {ActionParam.PrimitiveType<"string">} sectionNumber
 * @param {ActionParam.PrimitiveType<"string">} statuteReference
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface fulfillStatutoryObligation extends ActionDefinition<fulfillStatutoryObligation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'fulfillStatutoryObligation';
    description: 'Marks a statutory obligation as fulfilled and records the compliance evidence.';
    displayName: 'Fulfill Statutory Obligation';
    modifiedEntities: {
      StatutoryObligation: {
        created: true;
        modified: false;
      };
    };
    parameters: fulfillStatutoryObligation.ParamsDefinition;
    rid: 'ri.action.fulfill-statutory-obligation';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'fulfill-statutory-obligation';

    signatures: fulfillStatutoryObligation.Signatures;
  };
  apiName: 'fulfillStatutoryObligation';
  type: 'action';
  unsanitizedApiName: 'fulfill-statutory-obligation';
  osdkMetadata: typeof $osdkMetadata;
}

export const fulfillStatutoryObligation: fulfillStatutoryObligation = {
  apiName: 'fulfillStatutoryObligation',
  type: 'action',
  unsanitizedApiName: 'fulfill-statutory-obligation',
  osdkMetadata: $osdkMetadata,
};
