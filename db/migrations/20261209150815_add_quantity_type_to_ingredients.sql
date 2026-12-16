-- +goose Up
ALTER TABLE ingredients
ADD quantity_type VARCHAR(255) NOT NULL;

-- +goose Down
ALTER TABLE ingredients
DROP COLUMN quantity_type;
