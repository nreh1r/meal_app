-- +goose Up
SELECT 'up SQL query';

CREATE TABLE meals (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE ingredients (
    id BIGSERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    quantity FLOAT NOT NULL,
    is_spice BOOLEAN NOT NULL DEFAULT FALSE,
    meal_id BIGSERIAL REFERENCES meals (id),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

-- +goose Down
SELECT 'down SQL query';

DROP TABLE ingredients;
DROP TABLE meals;