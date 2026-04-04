import mongoose from "mongoose";

const ledgerSchema = new mongoose.Schema({
  account: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Account",
    required: [true, "ledger must be associated to an account"],
    immutable: true,
    index: true
  },
  amount: {
    type: Number,
    required: [ true, "Amount is required for creating a ledger entry" ],
    immutable: true
  },
  transaction: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Transaction",
    required: [true, "Ledger must be associated to an transaction"],
    immutable: true,
    index: true
  },
  type: {
    type: String,
    enum : {
      values: ["CREDIT", "DEBIT"],
      message: "Type can be either CREDIT or DEBIT"
    },
    required: [true, "Ledger type is required"],
    immutable: true,
  }

},{timestamps: true});


const preventLedgerModification = () => {
  throw new Error("Ledger entries are immutable and cannot be modified or deleted");
}

ledgerSchema.pre("remove", preventLedgerModification);
ledgerSchema.pre("findOneAndUpdate", preventLedgerModification);
ledgerSchema.pre("findOneAndReplace", preventLedgerModification);
ledgerSchema.pre("findOneAndReplace", preventLedgerModification);
ledgerSchema.pre("updateOne", preventLedgerModification);
ledgerSchema.pre("deleteOne", preventLedgerModification);
ledgerSchema.pre("updateMany", preventLedgerModification);
ledgerSchema.pre("deleteMany", preventLedgerModification);


export const Ledger = mongoose.model("Ledger", ledgerSchema);