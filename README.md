# ConnexCS ScriptForge Examples

This repository contains a collection of simple and reusable [ScriptForge](https://docs.connexcs.com/apps/architecture/scriptforge/) scripts for use with the ConnexCS platform.

Each script can be copied directly into your ScriptForge environment inside the ConnexCS Admin Portal.

All examples use the current ScriptForge runtime: ES modules (`import` / `export`), an exported `main` function, and for Class 5 scripts a call context created with `new cxC5Server(process.env.CORRELATION_ID)`. If you are moving scripts from the legacy runtime, see the [ScriptForge Migration Guide](https://docs.connexcs.com/apps/architecture/scriptforge-migration/).

---

## 📚 Script Index

| Script Name | Description | View |
|-------------|-------------|-------|
| `ctx Example` | Example using ctx to answer call, speak and hang up | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-example.js) |
| `ctx.answer` | Answer Call | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-answer.js) |
| `ctx.hangup` | Hang up the call | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-hangup.js) |
| `ctx.tts` | Perform text-to-speech on the call | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-tts.js) |
| `ctx.bridge` | Bridge the call to another destination | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-bridge.js) |
| `ctx.echo` | Echo the call | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-echo.js) |
| `ctx.play` | Play an audio file | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-play.js) |
| `ctx.ivr` | Interactive voice response to collect DTMF input | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-ivr.js) |
| `ctx.blockDtmf` | Block DTMF | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-blockdtmf.js) |
| `ctx.set & ctx.get` | Sets a variable and then retrieves it | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/ctx-set-get.js) |
| `simple-calling-card` | Class 5 Programmable Voice Application | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/simple-calling-card.js) |
| `account-jump.js` | Class 5 Account Jump (Pinless Calling Support). Not yet functional on the new runtime, see [scriptforge#13](https://github.com/connexcs/scriptforge/issues/13) | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/account-jump.js) |
| `api.js` | Uses cxRest to authenticate and fetch customer data from the ConnexCS API. | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/api.js) |
| `add-header.js` | Add Custom SIP Headers to Outbound Call | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/add-header.js) |
| `asrplus-faster-call-fail.js` | ASRPlus Pre-Check for Faster Call Failure | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/asrplus-faster-call-fail.js) |
| `better-date-time-restriction.js` | Enforce calling schedules based on the day of the week and time | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/better-date-time-restriction.js) |
| `email.js` |  Send an email | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/email.js) |
| `random-cli-from-did.js` | Random CLI from DID | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/random-cli-from-did.js) |
| `random-cli-from-ranges.js` | Choose a random CLI from a range of number ranges passed in as a variable. | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/random-cli-from-ranges.js) |
| `rss-feed.js` | Fetch and parse an RSS feed | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/rss-feed.js) |
| `pin-verification.js` | PIN Verification | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/pin-verification.js) |
| `simple-greeting.js` | Answer, greet the caller by CLI and hang up | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/simple-greeting.js) |
| `balance-announcer.js` | Customer Credit Balance Announcer Using SIP users | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/balance-announcer.js) |
| `dnc-check.js` | Reject calls to numbers on a DNC list stored in cxKV | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/dnc-check.js) |
| `outbound-honeypot.js` | Block a destination after repeated attempts in a short period | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/outbound-honeypot.js) |
| `random-cli.js` | Random CLI from a fixed list | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/random-cli.js) |
| `time-based-dialling.js` | Restrict dialling to set hours per day of the week | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/time-based-dialling.js) |
| `did-driver.js` | Template for a custom DID provider driver | [📄 View](https://github.com/connexcs/scriptforge-examples/blob/master/did-driver.js) |

---

## 🔧 Usage

To use any script:

1. Log in to your [**ConnexCS Control Panel**](https://app.connexcs.com)
2. Go to **IDE → ScriptForge**
3. Create or select a script file
4. Copy-paste contents of the chosen `.js` file
5. Save and assign it via  **routing**, or **DID**

---
