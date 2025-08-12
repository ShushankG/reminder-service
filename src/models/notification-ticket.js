import {
  timestamp,
  mysqlEnum,
  mysqlTable,
  text,
  varchar,
  serial
} from "drizzle-orm/mysql-core";

export const notificationTicket = mysqlTable("notification_ticket", {
  id: serial("id", { unsigned: true }).primaryKey(),
  subject: varchar("subject", { length: 255 }),
  content: text("content"),
  recepientEmail: varchar("recepient_email", { length: 320 }).notNull(),
  status: mysqlEnum("status", ["PENDING", "SUCCESS", "FAILED"]).notNull(),
  notificationTime: timestamp("notification_time").notNull(),
});
