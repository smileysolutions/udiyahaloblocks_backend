import bcrypt from "bcryptjs";
import User from "../models/User.js";
import CatalogItem from "../models/CatalogItem.js";
import { roleDefaults } from "./permissions.js";

export const seedDefaults = async () => {
  const userCount = await User.countDocuments();
  if (userCount === 0) {
    const techPass = process.env.TECH_TEAM_PASS || "Sanmugapriyan";
    const adminPass = process.env.ADMIN_PASS || "admin";

    const techHash = await bcrypt.hash(techPass, 10);
    const adminHash = await bcrypt.hash(adminPass, 10);

    await User.create([
      {
        username: "Developer",
        passwordHash: techHash,
        role: "Technical Team",
        permissions: roleDefaults("Technical Team"),
      },
      {
        username: "admin",
        passwordHash: adminHash,
        role: "Owner",
        permissions: roleDefaults("Owner"),
      },
    ]);
  }

  const catalogCount = await CatalogItem.countDocuments();
  if (catalogCount === 0) {
    const defaults = [
      // Sales catalog
      { type: "sales", product: "Block", size: "6x7x15", price: 0 },
      { type: "sales", product: "Block", size: "6x7x12", price: 0 },
      { type: "sales", product: "Block", size: "4x7x12", price: 0 },
      { type: "sales", product: "Sewage Ring", size: "2 ft", price: 0 },
      { type: "sales", product: "Sewage Ring", size: "3 ft", price: 0 },
      { type: "sales", product: "Sewage Ring", size: "3.5 ft", price: 0 },
      { type: "sales", product: "Sewage Ring", size: "4 ft", price: 0 },
      { type: "sales", product: "Sewage Ring Lid", size: "2 ft", price: 0 },
      { type: "sales", product: "Sewage Ring Lid", size: "3 ft", price: 0 },
      { type: "sales", product: "Sewage Ring Lid", size: "3.5 ft", price: 0 },
      { type: "sales", product: "Sewage Ring Lid", size: "4 ft", price: 0 },
      { type: "sales", product: "Plot", size: "2 ft", price: 0 },
      { type: "sales", product: "Compound Post & Slab", size: "6 ft", price: 0 },
      { type: "sales", product: "Compound Post & Slab", size: "8 ft", price: 0 },
      { type: "sales", product: "Window", size: "1x1", price: 0 },
      { type: "sales", product: "Window", size: "2x1", price: 0 },
      { type: "sales", product: "Window", size: "1.5x1.5", price: 0 },
      { type: "sales", product: "Window", size: "2x2", price: 0 },
      { type: "sales", product: "Hen Plate", size: "Standard", price: 0 },
      { type: "sales", product: "Exhaust Cover", size: "Standard", price: 0 },
      // Purchase catalog
      { type: "buy", product: "Dust", size: "Default", price: 0 },
      { type: "buy", product: "Cement", size: "Default", price: 0 },
      { type: "buy", product: "Jalli", size: "Default", price: 0 },
    ];

    await CatalogItem.insertMany(defaults);
  }
};
