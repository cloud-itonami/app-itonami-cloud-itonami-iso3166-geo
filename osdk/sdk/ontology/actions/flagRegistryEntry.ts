import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagRegistryEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    effectiveDate: {
      displayName: 'EffectiveDate';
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
      nullable: true;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    expiryDate: {
      displayName: 'ExpiryDate';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalBasis: {
      displayName: 'LegalBasis';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registryEntryId: {
      displayName: 'RegistryEntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    registryType: {
      displayName: 'RegistryType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    status: {
      displayName: 'Status';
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
   * Mark a procurement registry entry as flagged for review, typically due to a black-listing event or compliance violation.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly effectiveDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly expiryDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly legalBasis?: ActionParam.PrimitiveType<'string'> | null;

    readonly registryEntryId: ActionParam.PrimitiveType<'string'>;

    readonly registryType: ActionParam.PrimitiveType<'string'>;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Mark a procurement registry entry as flagged for review, typically due to a black-listing event or compliance violation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagRegistryEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagRegistryEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Mark a procurement registry entry as flagged for review, typically due to a black-listing event or compliance violation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"timestamp">} effectiveDate
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"timestamp">} [expiryDate]
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [legalBasis]
 * @param {ActionParam.PrimitiveType<"string">} registryEntryId
 * @param {ActionParam.PrimitiveType<"string">} registryType
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagRegistryEntry extends ActionDefinition<flagRegistryEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagRegistryEntry';
    description: 'Mark a procurement registry entry as flagged for review, typically due to a black-listing event or compliance violation.';
    displayName: 'Flag Registry Entry';
    modifiedEntities: {
      ProcurementRegistryEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: flagRegistryEntry.ParamsDefinition;
    rid: 'ri.action.flag-registry-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-registry-entry';

    signatures: flagRegistryEntry.Signatures;
  };
  apiName: 'flagRegistryEntry';
  type: 'action';
  unsanitizedApiName: 'flag-registry-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagRegistryEntry: flagRegistryEntry = {
  apiName: 'flagRegistryEntry',
  type: 'action',
  unsanitizedApiName: 'flag-registry-entry',
  osdkMetadata: $osdkMetadata,
};
