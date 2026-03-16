ALTER TABLE "artiles" RENAME TO "articles";--> statement-breakpoint
ALTER TABLE "articles" DROP CONSTRAINT "artiles_slug_unique";--> statement-breakpoint
ALTER TABLE "articles" DROP CONSTRAINT "artiles_author_id_usersSync_id_fk";
--> statement-breakpoint
ALTER TABLE "articles" ADD CONSTRAINT "articles_author_id_usersSync_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."usersSync"("id") ON DELETE no action ON UPDATE no action;--> statement-breakpoint
ALTER TABLE "articles" ADD CONSTRAINT "articles_slug_unique" UNIQUE("slug");