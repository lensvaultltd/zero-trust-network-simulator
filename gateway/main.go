package main

import (
	"bytes"
	"encoding/json"
	"fmt"
	"io/ioutil"
	"log"
	"net/http"
	"net/http/httputil"
	"net/url"
)

const opaURL = "http://opa:8181/v1/data/envoy/authz/allow"

func OPAAuthMiddleware(next http.Handler) http.Handler {
	return http.HandlerFunc(func(w http.ResponseWriter, r *http.Request) {
		// Construct OPA Input payload mimicking Envoy
		opaInput := map[string]interface{}{
			"input": map[string]interface{}{
				"attributes": map[string]interface{}{
					"request": map[string]interface{}{
						"http": map[string]interface{}{
							"path":    r.URL.Path,
							"headers": map[string]string{"authorization": r.Header.Get("Authorization")},
						},
					},
				},
			},
		}

		jsonData, _ := json.Marshal(opaInput)
		resp, err := http.Post(opaURL, "application/json", bytes.NewBuffer(jsonData))
		
		if err != nil || resp.StatusCode != 200 {
			http.Error(w, "Forbidden - OPA Unreachable", http.StatusForbidden)
			return
		}

		body, _ := ioutil.ReadAll(resp.Body)
		var opaResp map[string]interface{}
		json.Unmarshal(body, &opaResp)

		allowed, ok := opaResp["result"].(bool)
		if !ok || !allowed {
			http.Error(w, "Zero Trust Policy Violation: Access Denied", http.StatusForbidden)
			return
		}

		next.ServeHTTP(w, r)
	})
}

func main() {
	fmt.Println("Starting Zero Trust API Gateway on :80")
	
	// Setup Reverse Proxies
	frontendURL, _ := url.Parse("http://service-frontend:8080")
	billingURL, _ := url.Parse("http://service-billing:8080")
	vaultURL, _ := url.Parse("http://service-vault:8080")

	mux := http.NewServeMux()
	mux.Handle("/frontend", httputil.NewSingleHostReverseProxy(frontendURL))
	mux.Handle("/billing", httputil.NewSingleHostReverseProxy(billingURL))
	mux.Handle("/vault", httputil.NewSingleHostReverseProxy(vaultURL))

	log.Fatal(http.ListenAndServe(":80", OPAAuthMiddleware(mux)))
}
