import mongoose from "mongoose";

const permissionSchema = new mongoose.Schema(
  {
    add: { type: Boolean, default: true },
    edit: { type: Boolean, default: false },
    delete: { type: Boolean, default: false },
    reports: { type: Boolean, default: false },
    limits: { type: Boolean, default: false },
    backup: { type: Boolean, default: false },
    print: { type: Boolean, default: true },
    addNew: { type: Boolean, default: false },
  },
  { _id: false }
);

const userSchema = new mongoose.Schema(
  {
    username: { type: String, required: true, unique: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: {
      type: String,
      enum: ["Technical Team", "Owner", "Staff", "Worker"],
      default: "Worker",
    },
    permissions: { type: permissionSchema, default: () => ({}) },
  },
  { timestamps: true }
);

userSchema.set("toJSON", {
  transform: (_doc, ret) => {
    delete ret.passwordHash;
    return ret;
  },
});

export default mongoose.model("User", userSchema);
