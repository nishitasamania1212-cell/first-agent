# core.http

- Type ID: `core.http`
- Kind: `action`
- Credentials: optional as `credentials: { name, id }`; when set, `name` must be one of: `http_basic_auth`, `http_bearer_token`, `http_header_auth`, `http_query_auth`, `http_custom_auth`, `http_oauth2_client_credentials`
- Feedback mock: required

When the call needs authentication, resolve a credential through [integration selection](integrations.md#generic-http-credentials) instead of writing secrets into params; never ask the user to copy a credential ID.

## Props

- `method`: options; required
  - Values: `GET`, `POST`, `PUT`, `PATCH`, `DELETE`, `HEAD`, `OPTIONS`
- `url`: string; required
- `authentication`: options; optional
  - Values: `none`, `bearerToken`, `basicAuth`
- `bearerToken`: string; optional; when authentication=bearerToken
- `username`: string; optional; when authentication=basicAuth
- `password`: string; optional; when authentication=basicAuth
- `queryParameters`: object; optional
- `headers`: object; optional
- `bodyContentType`: options; optional
  - Values: `json`, `form`, `form-urlencoded`, `raw`
- `body`: string; optional
- `responseFormat`: options; optional
  - Values: `json`, `text`, `autodetect`
- `options`: object; optional
  - `timeout`: number; optional
  - `followRedirects`: boolean; optional
  - `ignoreSSL`: boolean; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-http',
  name: 'core.http',
  type: 'core.http',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.http node](https://culvii.com/docs/nodes/core/http/).
