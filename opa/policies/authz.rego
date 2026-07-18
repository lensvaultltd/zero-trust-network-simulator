package envoy.authz

import input.attributes.request.http as http_request

default allow = false

# Decode the JWT token passed by the Gateway
token = {"payload": payload} {
    [_, payload, _] := io.jwt.decode(http_request.headers.authorization)
}

# Rule: Anyone authenticated can access the frontend
allow {
    http_request.path == "/frontend"
    token.payload.role != ""
}

# Rule: Only employees and admins can access billing
allow {
    http_request.path == "/billing"
    token.payload.role == "employee"
}
allow {
    http_request.path == "/billing"
    token.payload.role == "admin"
}

# Rule: ONLY admins can access the secure vault
allow {
    http_request.path == "/vault"
    token.payload.role == "admin"
}
