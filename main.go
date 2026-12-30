package main

import (
	"database/sql"
	"fmt"
	"log"
	"log/slog"
	"net/http"
	"os"
	"time"

	_ "github.com/jackc/pgx/v5/stdlib"
	"github.com/joho/godotenv"
	"github.com/nreh1r/meal_app/internal/meals"
	"github.com/nreh1r/meal_app/internal/notifications"
	"github.com/nreh1r/meal_app/internal/server"
)

func main() {
	_ = godotenv.Load()

	logger := slog.New(slog.NewTextHandler(os.Stdout, nil))

	db, err := sql.Open("pgx", generatePostgresConnection())
	if err != nil {
		log.Fatal(err)
	}
	logger.Debug("Connected to Database")

	app := &server.Application{
		Logger:               logger,
		MealStore:            meals.NewStore(db),
		NotificationProvider: &notifications.NtfyProvider{Endpoint: envOr("NOTIFICATION_ENDPOINT", "")},
	}

	srv := http.Server{
		Addr:         ":" + envOr("PORT", "8000"),
		Handler:      app.Routes(),
		IdleTimeout:  time.Minute,
		ReadTimeout:  10 * time.Second,
		WriteTimeout: 10 * time.Second,
		ErrorLog:     slog.NewLogLogger(logger.Handler(), slog.LevelError),
	}

	logger.Info("Server started. Listening on :8000")
	err = srv.ListenAndServe()
	logger.Error(err.Error())
	os.Exit(1)
}

func generatePostgresConnection() string {
	if url := os.Getenv("DATABASE_URL"); url != "" {
		return url
	}

	user := os.Getenv("PGUSER")
	password := os.Getenv("PGPASSWORD")
	dbname := os.Getenv("PGDATABASE")

	return fmt.Sprintf("postgres://%s:%s@localhost:5439/%s?sslmode=disable", user, password, dbname)
}

func envOr(key, fallback string) string {
	if v := os.Getenv(key); v != "" {
		return v
	}

	return fallback
}
