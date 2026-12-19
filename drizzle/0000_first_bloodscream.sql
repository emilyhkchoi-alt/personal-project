CREATE TABLE "news" (
	"id" serial PRIMARY KEY NOT NULL,
	"headline" text NOT NULL,
	"url" text NOT NULL,
	"source" text NOT NULL,
	"date" date NOT NULL,
	"summary" text[] NOT NULL,
	"created_at" timestamp with time zone DEFAULT now() NOT NULL
);
