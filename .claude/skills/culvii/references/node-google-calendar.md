# googleCalendar

- Type ID: `googleCalendar`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `google_calendar`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; optional
  - Values: `event`
- `operation`: options; optional; when resource=event
  - Values: `create`, `readAll`
- `calendarId`: string; required; when resource=event, operation=create
- `summary`: string; optional; when resource=event, operation=create
- `start`: dateTime; required; when resource=event, operation=create
- `end`: dateTime; required; when resource=event, operation=create
- `additionalFields`: object; optional; when resource=event, operation=create
  - `description`: string; optional
  - `location`: string; optional
  - `timeZone`: string; optional
- `calendarId`: string; required; when resource=event, operation=readAll
- `output`: options; optional; when resource=event, operation=readAll
  - Values: `simple`, `raw`, `fields`
- `limit`: number; required; when resource=event, operation=readAll
- `fields`: checkbox; required; when output=fields, resource=event, operation=readAll
  - Values: `id`, `status`, `summary`, `description`, `location`, `htmlLink`, `updated`, `start`, `end`
- `userFilters`: object; optional; when resource=event, operation=readAll
  - `query`: string; optional
  - `timeMin`: dateTime; optional
  - `timeMax`: dateTime; optional
  - `singleEvents`: boolean; optional
  - `showDeleted`: boolean; optional
  - `timeZone`: string; optional
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'google-calendar',
  name: 'googleCalendar',
  type: 'googleCalendar',
  credentials: { name: 'google_calendar', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii googleCalendar node](https://culvii.com/docs/nodes/connectors/google-calendar/).
