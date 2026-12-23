# slack

- Type ID: `slack`
- Kind: `action`
- Credentials: required as `credentials: { name, id }`; `name` must be one of: `slack_bot`, `slack_user`
- Feedback mock: required

Resolve the credential through [integration selection](integrations.md); never ask the user to copy a credential ID.

## Props

- `resource`: options; required
  - Values: `message`, `reaction`, `user`, `channel`, `file`, `search`, `interaction`
- `operation`: options; required; when resource=message
  - Values: `send`, `sendByEmail`, `update`, `delete`, `getReplies`, `getPermalink`, `schedule`, `listScheduled`, `cancelScheduled`, `sendEphemeral`
- `channel`: string; required; when resource=message, operation=send
- `text`: string; required; when resource=message, operation=send
- `additionalFields`: object; optional; when resource=message, operation=send
  - `thread_ts`: string; optional
  - `reply_broadcast`: boolean; optional
  - `blocks`: json; optional
  - `mrkdwn`: boolean; optional
  - `link_names`: boolean; optional
  - `unfurl_links`: boolean; optional
  - `unfurl_media`: boolean; optional
- `email`: string; required; when resource=message, operation=sendByEmail
- `text`: string; required; when resource=message, operation=sendByEmail
- `messageOptions`: object; optional; when resource=message, operation=sendByEmail
  - `blocks`: json; optional
  - `mrkdwn`: boolean; optional
  - `link_names`: boolean; optional
  - `unfurl_links`: boolean; optional
  - `unfurl_media`: boolean; optional
- `channel`: string; required; when resource=message, operation=sendEphemeral
- `userId`: string; required; when resource=message, operation=sendEphemeral
- `text`: string; required; when resource=message, operation=sendEphemeral
- `ephemeralOptions`: object; optional; when resource=message, operation=sendEphemeral
  - `thread_ts`: string; optional
  - `blocks`: json; optional
  - `link_names`: boolean; optional
- `channel`: string; required; when resource=message, operation=schedule
- `text`: string; required; when resource=message, operation=schedule
- `postAt`: dateTime; required; when resource=message, operation=schedule
- `scheduleOptions`: object; optional; when resource=message, operation=schedule
  - `thread_ts`: string; optional
  - `reply_broadcast`: boolean; optional
  - `blocks`: json; optional
  - `link_names`: boolean; optional
  - `unfurl_links`: boolean; optional
  - `unfurl_media`: boolean; optional
- `channelId`: string; optional; when resource=message, operation=listScheduled
- `oldest`: dateTime; optional; when resource=message, operation=listScheduled
- `latest`: dateTime; optional; when resource=message, operation=listScheduled
- `limit`: number; optional; when resource=message, operation=listScheduled
- `cursor`: string; optional; when resource=message, operation=listScheduled
- `channelId`: string; required; when resource=message, operation=cancelScheduled
- `scheduledMessageId`: string; required; when resource=message, operation=cancelScheduled
- `channelId`: string; required; when resource=message, operation=update
- `messageTs`: string; required; when resource=message, operation=update
- `text`: string; required; when resource=message, operation=update
- `blocks`: json; optional; when resource=message, operation=update
- `channelId`: string; required; when resource=message, operation=delete
- `messageTs`: string; required; when resource=message, operation=delete
- `channelId`: string; required; when resource=message, operation=getReplies
- `threadTs`: string; required; when resource=message, operation=getReplies
- `limit`: number; optional; when resource=message, operation=getReplies
- `output`: options; optional; when resource=message, operation=getReplies
  - Values: `simple`, `raw`
- `cursor`: string; optional; when resource=message, operation=getReplies
- `channelId`: string; required; when resource=message, operation=getPermalink
- `messageTs`: string; required; when resource=message, operation=getPermalink
- `operation`: options; required; when resource=reaction
  - Values: `add`, `remove`
- `channelId`: string; required; when resource=reaction, operation=add
- `messageTs`: string; required; when resource=reaction, operation=add
- `emoji`: string; required; when resource=reaction, operation=add
- `channelId`: string; required; when resource=reaction, operation=remove
- `messageTs`: string; required; when resource=reaction, operation=remove
- `emoji`: string; required; when resource=reaction, operation=remove
- `operation`: options; required; when resource=user
  - Values: `getByEmail`, `getMany`, `getProfile`, `updateProfile`
- `email`: string; required; when resource=user, operation=getByEmail
- `output`: options; optional; when resource=user, operation=getByEmail
  - Values: `simple`, `raw`
- `limit`: number; optional; when resource=user, operation=getMany
- `output`: options; optional; when resource=user, operation=getMany
  - Values: `simple`, `raw`
- `cursor`: string; optional; when resource=user, operation=getMany
- `user`: string; optional; when resource=user, operation=getProfile
- `user`: string; optional; when resource=user, operation=updateProfile
- `clearStatus`: boolean; optional; when resource=user, operation=updateProfile
- `status_text`: string; optional; when resource=user, operation=updateProfile
- `status_emoji`: string; optional; when resource=user, operation=updateProfile
- `status_expiration`: string; optional; when resource=user, operation=updateProfile
- `first_name`: string; optional; when resource=user, operation=updateProfile
- `last_name`: string; optional; when resource=user, operation=updateProfile
- `email`: string; optional; when resource=user, operation=updateProfile
- `operation`: options; required; when resource=channel
  - Values: `getMany`, `create`, `archive`, `setTopic`, `invite`, `remove`
- `channelTypes`: options; optional; when resource=channel, operation=getMany
  - Values: `public`, `private`, `publicAndPrivate`, `directMessages`, `groupDirectMessages`, `all`
- `excludeArchived`: boolean; optional; when resource=channel, operation=getMany
- `limit`: number; optional; when resource=channel, operation=getMany
- `output`: options; optional; when resource=channel, operation=getMany
  - Values: `simple`, `raw`
- `cursor`: string; optional; when resource=channel, operation=getMany
- `channelName`: string; required; when resource=channel, operation=create
- `isPrivate`: boolean; optional; when resource=channel, operation=create
- `channelId`: string; required; when resource=channel, operation=archive
- `channelId`: string; required; when resource=channel, operation=setTopic
- `topic`: string; required; when resource=channel, operation=setTopic
- `channelId`: string; required; when resource=channel, operation=invite
- `userIds`: string; required; when resource=channel, operation=invite
- `channelId`: string; required; when resource=channel, operation=remove
- `userId`: string; required; when resource=channel, operation=remove
- `operation`: options; required; when resource=file
  - Values: `upload`, `getInfo`, `download`
- `binaryPropertyName`: string; required; when resource=file, operation=upload
- `channelId`: string; optional; when resource=file, operation=upload
- `uploadOptions`: object; optional; when resource=file, operation=upload
  - `filename`: string; optional
  - `title`: string; optional
  - `initial_comment`: string; optional
  - `thread_ts`: string; optional
  - `alt_txt`: string; optional
- `fileId`: string; required; when resource=file, operation=getInfo
- `output`: options; optional; when resource=file, operation=getInfo
  - Values: `simple`, `raw`
- `fileId`: string; required; when resource=file, operation=download
- `binaryPropertyName`: string; required; when resource=file, operation=download
- `operation`: options; required; when resource=search
  - Values: `messages`, `files`
- `query`: string; required; when resource=search
- `count`: number; optional; when resource=search
- `page`: number; optional; when resource=search
- `sort`: options; optional; when resource=search
  - Values: `score`, `timestamp`
- `sort_dir`: options; optional; when resource=search
  - Values: `asc`, `desc`
- `operation`: options; required; when resource=interaction
  - Values: `respond`
- `responseUrl`: string; required; when resource=interaction, operation=respond
- `text`: string; optional; when resource=interaction, operation=respond
- `blocks`: json; optional; when resource=interaction, operation=respond
- `replaceOriginal`: boolean; optional; when resource=interaction, operation=respond
- `responseType`: options; optional; when resource=interaction, operation=respond
  - Values: `in_channel`, `ephemeral`
- `pauseAfterExecution`: boolean; optional

## Example

```ts
new Step({
  id: 'slack',
  name: 'slack',
  type: 'slack',
  credentials: { name: 'slack_bot', id: 'credential-id' },
  params: { /* use the required props and conditional values above */ },
});
```

Further reading: [Culvii slack node](https://culvii.com/docs/nodes/connectors/slack/).
