package main

import (
	"embed"
	"io/fs"
	"net/http"
	"os"
)

//go:embed html/*
var content embed.FS

func main() {
	serverRoot, _ := fs.Sub(content, "html")
	http.Handle("/", http.FileServer(http.FS(serverRoot)))

	port := os.Getenv("PORT")
	if port == "" {
		port = "8080"
	}

	http.ListenAndServe(":8080", nil)
}
