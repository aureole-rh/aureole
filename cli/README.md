# aureole

**Let agents work. Keep control.**

A persistent cloud desktop for your AI agents. Aureole gives an agent a Linux desktop of its own (browser, terminal, disk) behind one MCP address. You watch it live and take over when a step needs a person.

```sh
npx aureole
```

Run it with no arguments to pick a client from a list. Aureole shows which clients are installed and which are already connected.

## Commands

| Command                       | What it does                                                                                                |
| ----------------------------- | ----------------------------------------------------------------------------------------------------------- |
| `aureole`                     | Pick a client with the arrow keys and connect it                                                            |
| `aureole connect <client>`    | Adds Aureole to that client (runs its own `mcp add`, or writes its config file). Add `--dry-run` to preview |
| `aureole disconnect <client>` | Removes it again                                                                                            |
| `aureole doctor`              | Checks the service and shows every client: installed, connected, or not found                               |
| `aureole config <client>`     | Prints the config only and changes nothing                                                                  |
| `aureole url`                 | Prints the MCP address                                                                                      |
| `aureole status`              | Checks that the service answers                                                                             |
| `aureole open`                | Opens your desktop in the browser                                                                           |
| `aureole clients`             | Lists supported clients                                                                                     |

Clients: `claude-code`, `codex`, `gemini`, `grok`, `cursor`, `copilot`, `windsurf`, `claude-desktop`, `chatgpt`.

Sign-in is OAuth in your client. No API key goes in a file. When a JSON config already exists, the old file is kept as `.bak`.

MCP address: `https://aureole.cloud/mcp`. Set `AUREOLE_URL` to point at another deployment.

- Site: https://aureole.cloud
- X: https://x.com/aureole_rh
- Source: https://github.com/aureole-rh/aureole
