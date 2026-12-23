# Surface configuration and visual approval

Use this flow for every newly authored workflow. The agent authors surfaces; the user reviews the exact Culvii renderer before accepting them.

## Choose before validation

1. After planning the workflow graph and expected node data, ask once through the agent's native in-run question tool whether the user wants runtime widgets or platform defaults. Do not end the chat run to ask.
2. If the user chooses configuration, ask for each node in each workflow whether to create a custom surface, attach a real existing surface, or use the default. Combine independent choices into the fewest prompts the agent supports.
3. Read [surface authoring](surface-authoring.md) and only the component catalog pages needed for custom choices. Use expected output shape and workflow purpose; do not ask the user to write component documents.
4. Create every custom candidate as a real Culvii `Surface` and attach it to its workflow step before the first `culvii dev`. Attach selected existing surfaces now and leave default choices unchanged.

Do not add a wait surface or pause merely to display output. A wait surface is valid only when the workflow already needs human input.

## Validate, execute, and review

1. Start one tracked `culvii dev` process after the workflow and all candidate surfaces exist. Fix every validation and sync error before previewing.
2. Run the [workflow feedback cycle](feedback-cycle.md). Its successful execution supplies the preview data. For a cron, webhook, or polling trigger, use its temporary manual-trigger conversion and representative payload; never invoke or mock the runtime trigger implementation.
3. Share the live Development Console URL printed by `culvii dev` (e.g., `https://console.../<tenant>/development/dev`) with the user.
4. Guide the user to review and approve the custom candidate surfaces in the Console while `culvii dev` stays running. The review page uses the production surface renderer, groups items by workflow, and labels each preview as **Mocked output**, **Simulated trigger**, or **Executed output**. It shows only the configured custom surfaces.
5. Collect the user's outcomes/decisions via the agent's native in-run question tool. Wait for the user to choose **Keep this surface**, **Request changes**, or **Use default** for every item.
6. For changes, edit the real surface and let the active `culvii dev` watcher validate/sync it. Ask the user to review again after the next successful feedback execution. For default, remove the custom attachment/resource as appropriate and let `culvii dev` validate it.

## Finish

Every configured node must end as accepted custom, selected existing, platform default, or explicitly skipped. Restore any temporary trigger conversion, wait for `culvii dev` to sync it, then stop only the exact `culvii dev` process started for this task. Never report completion while a custom surface is awaiting review.
