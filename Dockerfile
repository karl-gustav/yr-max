FROM golang:1-alpine AS builder
WORKDIR /app

# Fetch dependencies first to improve caching/build speed
COPY go.mod go.sum ./
RUN --mount=type=cache,target=/go/pkg/mod \
    go mod download

COPY . ./

# CGO_ENABLED=0 == No libc (bigger but more independent binary)
RUN --mount=type=cache,target=/root/.cache/go-build \
    --mount=type=cache,target=/go/pkg/mod \
	env GOOS=linux GOARCH=amd64 CGO_ENABLED=0 go build -o main

FROM gcr.io/distroless/static:nonroot
COPY --from=builder /app/main .
CMD ["./main"]
