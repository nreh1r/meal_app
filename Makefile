COMPOSE=docker compose

run:
	${COMPOSE} up -d postgres
	go run ./