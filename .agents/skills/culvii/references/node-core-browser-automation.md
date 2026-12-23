# core.browserAutomation

- Type ID: `core.browserAutomation`
- Kind: `action`
- Credentials: not required
- Feedback mock: required

## Props

- `url`: string; required
- `timeoutMs`: number; optional
- `includeHtml`: boolean; optional
- `auth`: object; required
  - `type`: options; required
    - Values: `none`, `form`
  - `loginUrl`: string; optional; when type=form
  - `usernameSelector`: string; optional; when type=form
  - `passwordSelector`: string; optional; when type=form
  - `submitSelector`: string; optional; when type=form
  - `otpSelector`: string; optional; when type=form
  - `otpSubmitSelector`: string; optional; when type=form
  - `useTotp`: boolean; optional; when type=form
- `steps`: array; optional
  - `step`: object; optional
    - `type`: options; optional
      - Values: `goto`, `fill`, `click`, `waitForSelector`, `waitForTimeout`, `extract`
    - `url`: string; optional; when type=goto
    - `waitUntil`: options; optional; when type=goto
      - Values: `load`, `domcontentloaded`, `networkidle`
    - `selector`: string; optional; when type=fill|click|waitForSelector
    - `value`: string; optional; when type=fill
    - `timeoutMs`: number; optional; when type=waitForSelector|waitForTimeout
    - `selectors`: array; optional; when type=extract
      - `selectorRule`: object; optional
        - `key`: string; optional
        - `selector`: string; optional
        - `type`: options; optional
          - Values: `text`, `texts`, `attr`, `attrs`
        - `attrName`: string; optional; when type=attr|attrs
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'core-browser-automation',
  name: 'core.browserAutomation',
  type: 'core.browserAutomation',
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii core.browserAutomation node](https://culvii.com/docs/nodes/core/browser-automation/).
