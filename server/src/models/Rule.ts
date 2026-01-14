import { Schema, model, type InferSchemaType } from "mongoose";

export const ruleConditionFields = ["subject", "from"] as const;
export const ruleConditionOperators = ["contains", "equals"] as const;
export const ruleActionTypes = ["addTag", "autoReply"] as const;

const RuleSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    enabled: { type: Boolean, default: true },
    condition: {
      field: { type: String, enum: ruleConditionFields, required: true },
      operator: { type: String, enum: ruleConditionOperators, required: true },
      value: { type: String, required: true, trim: true }
    },
    action: {
      type: { type: String, enum: ruleActionTypes, required: true },
      value: { type: String, required: true, trim: true }
    }
  },
  { timestamps: { createdAt: true, updatedAt: false } }
);

export type Rule = InferSchemaType<typeof RuleSchema> & { _id: string };

export const RuleModel = model("Rule", RuleSchema);

