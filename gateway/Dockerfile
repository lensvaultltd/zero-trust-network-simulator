FROM golang:1.20-alpine
WORKDIR /app
COPY main.go .
RUN go mod init zt-gateway && go build -o gateway main.go
CMD ["./gateway"]
