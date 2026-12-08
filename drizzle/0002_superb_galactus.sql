ALTER TABLE "password_resets" DISABLE ROW LEVEL SECURITY;--> statement-breakpoint
DROP TABLE "password_resets" CASCADE;--> statement-breakpoint
DROP INDEX "accounts_email_idx";--> statement-breakpoint
-- Email ghi trước bản này chưa được xác nhận: xóa, người chơi ghi lại để nhận thư xác nhận.
UPDATE "accounts" SET "email" = NULL;--> statement-breakpoint
CREATE UNIQUE INDEX "accounts_email_idx" ON "accounts" USING btree ("email");