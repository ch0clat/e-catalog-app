"use server"

import { db } from "@/db";
import { items } from "@/db/schema";

export async function getAllItems() {
  return db.select().from(items);
}