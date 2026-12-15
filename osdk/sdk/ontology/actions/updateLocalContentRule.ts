import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace updateLocalContentRule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    applicableSectors: {
      displayName: 'ApplicableSectors';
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
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    enforcementDate: {
      displayName: 'EnforcementDate';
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
    isMandatory: {
      displayName: 'IsMandatory';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    minimumDomesticShare: {
      displayName: 'MinimumDomesticShare';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    ruleCode: {
      displayName: 'RuleCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ruleId: {
      displayName: 'RuleId';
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
   * Modify the minimum domestic share threshold or applicable sectors for a local-content regulation.
   */
  export interface Params {
    readonly applicableSectors: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcementDate?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isMandatory?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly minimumDomesticShare: ActionParam.PrimitiveType<'double'>;

    readonly ruleCode: ActionParam.PrimitiveType<'string'>;

    readonly ruleId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Modify the minimum domestic share threshold or applicable sectors for a local-content regulation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: updateLocalContentRule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<updateLocalContentRule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Modify the minimum domestic share threshold or applicable sectors for a local-content regulation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} applicableSectors
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"timestamp">} [enforcementDate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isMandatory]
 * @param {ActionParam.PrimitiveType<"double">} minimumDomesticShare
 * @param {ActionParam.PrimitiveType<"string">} ruleCode
 * @param {ActionParam.PrimitiveType<"string">} ruleId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface updateLocalContentRule extends ActionDefinition<updateLocalContentRule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'updateLocalContentRule';
    description: 'Modify the minimum domestic share threshold or applicable sectors for a local-content regulation.';
    displayName: 'Update Local-Content Rule';
    modifiedEntities: {
      LocalContentRule: {
        created: true;
        modified: false;
      };
    };
    parameters: updateLocalContentRule.ParamsDefinition;
    rid: 'ri.action.update-local-content-rule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'update-local-content-rule';

    signatures: updateLocalContentRule.Signatures;
  };
  apiName: 'updateLocalContentRule';
  type: 'action';
  unsanitizedApiName: 'update-local-content-rule';
  osdkMetadata: typeof $osdkMetadata;
}

export const updateLocalContentRule: updateLocalContentRule = {
  apiName: 'updateLocalContentRule',
  type: 'action',
  unsanitizedApiName: 'update-local-content-rule',
  osdkMetadata: $osdkMetadata,
};
