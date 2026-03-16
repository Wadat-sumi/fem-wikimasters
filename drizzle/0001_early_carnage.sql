CREATE TABLE "artiles" (
	"id" serial PRIMARY KEY NOT NULL,
	"title" text NOT NULL,
	"slug" text NOT NULL,
	"content" text NOT NULL,
	"image_url" text,
	"published" boolean DEFAULT false NOT NULL,
	"author_id" text NOT NULL,
	"created_at" timestamp DEFAULT now() NOT NULL,
	"upated_at" timestamp DEFAULT now() NOT NULL,
	CONSTRAINT "artiles_slug_unique" UNIQUE("slug")
);
--> statement-breakpoint
ALTER TABLE "artiles" ADD CONSTRAINT "artiles_author_id_usersSync_id_fk" FOREIGN KEY ("author_id") REFERENCES "public"."usersSync"("id") ON DELETE no action ON UPDATE no action;