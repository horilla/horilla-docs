# **E-Signature**

The **E-Signature** group holds one page, **Firma E-Signature**, which connects Horilla to an online e-signature service so offer letters can be sent to candidates for signature.

::: info After 2.4.0: switched off in the latest source
Firma was added on 26 November 2026, and on 1 December 2026 it was taken out of the list of loaded apps ("still under testing and not ready to be enabled by default"). In the source of 2 December 2026 there is no **E-Signature** group in the Settings menu, no `/firma/settings/` page and no E-Signatures tab on candidates. The screenshot and text below come from the demo workspace, which was built while Firma was still loaded. Treat this section as a preview: it applies only to a build that still has the Firma app, and it will not be in a standard installation until the app is switched back on.
:::

**Settings → E-Signature → Firma E-Signature** (`/firma/settings/`). It connects Horilla to Firma (firma.dev), an online e-signature service, so offer letters can be sent to candidates for signature. The signed document is stored on the candidate's **E-Signatures** tab. Maya (administrator) sees this page; Sofia is sent back to the dashboard (checked).

![Firma E-Signature settings](media/settings-firma-esignature.png)

1. The webhook address
2. The warning about webhooks
3. Enable Firma E-Signature
4. Default Expiration (Hours)
5. The API key and webhook secret
6. Save

**Before you start, on the Firma side.** Create an **API key** in the Firma dashboard under Settings, API Keys. In the same dashboard (Settings, Webhook Configuration) register the webhook address shown in (1), turn **Enable Webhooks** on, and copy the **Webhook Signing Secret**. Firma has this switch off by default and cannot change it through its API, and a test delivery from Firma arrives even when the switch is off, so a successful test does not prove real events will arrive (the page says so in the yellow box).

**The fields**

- **Webhook URL** (1). Read-only address Firma must call. It is built from the address you opened Horilla with.
- **Enable Firma E-Signature** (3). A tick box; off in this workspace.
- **Default Expiration (Hours)** (4). How long a signing request stays open. 168 (seven days) here. The help line says to leave it empty to use Firma's own expiration.
- **Firma Api Key** and **Webhook Signing Secret** (5). Password boxes. Leave them empty to keep the saved values.

**What we could check.** This page is from a newer build than the 2.4.0 code we could read, so the text comes from the page itself and not from code. The form is unstyled (plain labels, tick box and password boxes without borders). The intro mentions a "Register Webhook" action, but only Save was visible; it may appear after a key is saved. Where the Send for Signature button sits on the candidate and what happens after signing were not tested.

**When it is off.** Nothing is sent to Firma.
